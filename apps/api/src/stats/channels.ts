import { APPLICATION_SOURCES, type ApplicationSource, type ApplicationStatus } from '@jt/shared';
import { and, asc, eq, inArray, isNotNull, isNull, lte } from 'drizzle-orm';
import type { DbOrTx } from '../db/client';
import { applications, statusEvents } from '../db/schema';
import { dateIn, todayIn } from '../lib/dates';
import { getUserSettings } from '../users/service';

/**
 * Results by channel: where your applications get answers.
 *
 * Idea credit: career-ops (MIT, github.com/career-ops-hq/career-ops) reports advance rates per
 * applicant-tracking channel. This is our own implementation over ApplyTrail's status history.
 *
 * It reports what happened, not why. A channel that replies less may screen harder, or may just
 * carry the roles that fit you less, so the UI never calls it a cause.
 */

/** A reply: any sign the employer looked at it (Viewed or later, or Rejected). Ghosted/withdrawn are not replies. */
export const REPLY_STATUSES: ApplicationStatus[] = ['viewed', 'assessment', 'shortlisted', 'interview', 'offer', 'rejected'];
const INTERVIEW_STATUSES: ApplicationStatus[] = ['interview', 'offer'];
/** Below this many applications a channel's rate is shown but not compared. */
export const MIN_CHANNEL_SAMPLE = 5;

export interface ChannelRow {
  source: ApplicationSource;
  /** Applications with an applied date (submitted), not archived. */
  applied: number;
  /** Of those, how many got any reply. */
  replied: number;
  /** Of those, how many reached Interview or Offer. */
  interviews: number;
  /** replied / applied, 0–1. */
  replyRate: number;
  /** Median calendar days from the applied date to the first reply, in the user's timezone. Null without replies. */
  medianDaysToReply: number | null;
  /** Still Applied with no reply. */
  waiting: number;
  /** True when applied >= MIN_CHANNEL_SAMPLE, so the rate can be compared with other channels. */
  enoughData: boolean;
}

export interface ChannelStats {
  minSample: number;
  total: Omit<ChannelRow, 'source' | 'enoughData'>;
  channels: ChannelRow[];
  /** The channel with the highest reply rate among those with enough data, when at least two qualify. */
  best: ApplicationSource | null;
}

function median(values: number[]): number | null {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

/** Whole calendar days between two YYYY-MM-DD dates (to - from), never negative. */
function dayDiff(from: string, to: string): number {
  const ms = Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`);
  return Math.max(0, Math.round(ms / 86_400_000));
}

export async function getChannelStats(db: DbOrTx, userId: string, now = new Date()): Promise<ChannelStats> {
  const { timezone } = await getUserSettings(db, userId);
  const today = todayIn(timezone, now);
  const mine = and(
    eq(applications.userId, userId),
    isNull(applications.archivedAt),
    isNotNull(applications.appliedOn),
    lte(applications.appliedOn, today),
  );

  const apps = await db
    .select({ id: applications.id, source: applications.source, appliedOn: applications.appliedOn, status: applications.status })
    .from(applications)
    .where(mine);
  if (!apps.length) {
    return { minSample: MIN_CHANNEL_SAMPLE, total: { applied: 0, replied: 0, interviews: 0, replyRate: 0, medianDaysToReply: null, waiting: 0 }, channels: [], best: null };
  }

  // Status changes that really happened (applied, not undone, not an undo/redo), oldest first.
  const events = await db
    .select({ applicationId: statusEvents.applicationId, toStatus: statusEvents.toStatus, occurredAt: statusEvents.occurredAt })
    .from(statusEvents)
    .innerJoin(applications, eq(applications.id, statusEvents.applicationId))
    .where(
      and(
        mine,
        eq(statusEvents.disposition, 'applied'),
        isNull(statusEvents.revertedAt),
        isNull(statusEvents.revertsEventId),
        inArray(statusEvents.toStatus, REPLY_STATUSES),
      ),
    )
    .orderBy(asc(statusEvents.occurredAt));

  const firstReply = new Map<string, Date>();
  const reachedInterview = new Set<string>();
  for (const e of events) {
    if (!firstReply.has(e.applicationId)) firstReply.set(e.applicationId, e.occurredAt);
    if (INTERVIEW_STATUSES.includes(e.toStatus)) reachedInterview.add(e.applicationId);
  }

  type Acc = { applied: number; replied: number; interviews: number; waiting: number; days: number[] };
  const empty = (): Acc => ({ applied: 0, replied: 0, interviews: 0, waiting: 0, days: [] });
  const bySource = new Map<ApplicationSource, Acc>();
  const all = empty();

  for (const a of apps) {
    const acc = bySource.get(a.source) ?? empty();
    bySource.set(a.source, acc);
    const first = firstReply.get(a.id);
    // A record created straight into a later status (manual entry, import) has no reply event: its status still counts.
    const replied = !!first || REPLY_STATUSES.includes(a.status);
    const interviewed = reachedInterview.has(a.id) || INTERVIEW_STATUSES.includes(a.status);
    for (const t of [acc, all]) {
      t.applied++;
      if (replied) t.replied++;
      if (interviewed) t.interviews++;
      if (a.status === 'applied' && !replied) t.waiting++;
      if (first && a.appliedOn) t.days.push(dayDiff(a.appliedOn, dateIn(first, timezone)));
    }
  }

  const row = (t: Acc) => ({
    applied: t.applied,
    replied: t.replied,
    interviews: t.interviews,
    replyRate: t.applied ? t.replied / t.applied : 0,
    medianDaysToReply: median(t.days),
    waiting: t.waiting,
  });

  const channels: ChannelRow[] = [...bySource.entries()]
    .map(([source, t]) => ({ source, ...row(t), enoughData: t.applied >= MIN_CHANNEL_SAMPLE }))
    .sort((a, b) => b.applied - a.applied || APPLICATION_SOURCES.indexOf(a.source) - APPLICATION_SOURCES.indexOf(b.source));

  const comparable = channels.filter((c) => c.enoughData);
  const top = [...comparable].sort((a, b) => b.replyRate - a.replyRate)[0];
  const best = comparable.length >= 2 && top && top.replyRate > 0 ? top.source : null;

  return { minSample: MIN_CHANNEL_SAMPLE, total: row(all), channels, best };
}
