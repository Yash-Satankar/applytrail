import { APPLICATION_SOURCES, WORK_MODES } from '@jt/shared';
import { Router } from 'express';
import { z } from 'zod';
import type { Db } from '../db/client';
import { applicationResumes } from '../db/schema';
import { forbidden, parse } from '../lib/http';
import { answerInput } from '../applications/schemas';
import {
  addJobDescription,
  createApplication,
  findDuplicateMatches,
  getApplication,
  replaceAnswers,
  sha256Hex,
} from '../applications/service';
import { proposeStatus } from '../applications/status';
import { dateIn } from '../lib/dates';
import { getUserSettings } from '../users/service';

/**
 * The bridge from the Applyright plugin: after the user approves and submits an application,
 * Applyright logs it here with the exact tailored resume, the answers given and the JD.
 * Every write is a user action (source 'applyright'), never an automatic signal.
 */

const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => v || null)
    .nullish();

const keywordList = z.array(z.string().trim().min(1).max(100)).max(200).default([]);

export const applyrightLogSchema = z.object({
  companyName: z.string().trim().min(1).max(200),
  roleTitle: z.string().trim().min(1).max(300),
  jobUrl: z.url({ protocol: /^https?$/ }).max(2000).nullish().or(z.literal('').transform(() => null)),
  source: z.enum(APPLICATION_SOURCES).optional(),
  /** Raw portal name, e.g. "Greenhouse" or "Naukri apply on company site". */
  sourceDetail: text(200),
  location: text(200),
  workMode: z.enum(WORK_MODES).optional(),
  experienceAsked: text(100),
  salaryListed: text(200),
  /** 'applied' once submitted; 'saved' for a job Applyright prepared but the user has not sent yet. */
  status: z.enum(['applied', 'saved']).default('applied'),
  appliedOn: z.iso.date().nullish(),
  jd: z.string().trim().max(100_000).optional(),
  answers: z.array(answerInput.omit({ libraryItemId: true })).max(100).optional(),
  resume: z
    .object({
      fileName: z.string().trim().min(1).max(300),
      label: text(200),
      /** Plain text of the tailored resume (recommended: lets prep and Ask use it). */
      text: z.string().trim().max(50_000).optional(),
      keywordsMatched: keywordList,
      keywordGaps: keywordList,
    })
    .optional(),
  notes: text(20_000),
});
export type ApplyrightLogInput = z.infer<typeof applyrightLogSchema>;

export async function logApplyrightApplication(db: Db, userId: string, input: ApplyrightLogInput) {
  const matches = await findDuplicateMatches(db, userId, input);
  // Same posting → always the same record. Same company + similar role → reuse it only while it
  // is still just "saved" (e.g. clipped earlier with the extension); otherwise it's a new application.
  const target = matches.find((m) => m.level === 'exact') ?? matches.find((m) => m.level === 'likely' && m.status === 'saved');
  // Back-date only for an earlier day; a same-day log is "now", so it sorts after anything saved earlier today.
  const { timezone } = await getUserSettings(db, userId);
  const occurredAt = input.appliedOn && input.appliedOn < dateIn(new Date(), timezone) ? new Date(`${input.appliedOn}T12:00:00Z`) : undefined;

  let applicationId: string;
  let created = false;
  if (target) {
    applicationId = target.id;
    if (input.status === 'applied' && target.status === 'saved') {
      await proposeStatus(db, { userId, applicationId, status: 'applied', source: 'applyright', occurredAt, note: 'Submitted with Applyright' });
    }
    if (input.jd) await addJobDescription(db, userId, applicationId, { content: input.jd, sourceUrl: input.jobUrl ?? null }, 'applyright');
    if (input.answers?.length) await replaceAnswers(db, userId, applicationId, input.answers);
  } else {
    const result = await createApplication(
      db,
      userId,
      {
        companyName: input.companyName,
        roleTitle: input.roleTitle,
        jobUrl: input.jobUrl ?? null,
        source: input.source,
        sourceDetail: input.sourceDetail ?? null,
        location: input.location ?? null,
        workMode: input.workMode,
        experienceAsked: input.experienceAsked ?? null,
        salaryListed: input.salaryListed ?? null,
        status: input.status,
        appliedOn: input.appliedOn ?? null,
        notes: input.notes ?? null,
        jd: input.jd,
        answers: input.answers,
        via: 'manual',
        // A likely match that's already past "saved" is a different application (e.g. a re-apply).
        confirmDuplicate: true,
      },
      'applyright',
    );
    applicationId = result.application.id;
    created = true;
  }

  let resumeLogged = false;
  if (input.resume) {
    const r = input.resume;
    const [row] = await db
      .insert(applicationResumes)
      .values({
        userId,
        applicationId,
        fileName: r.fileName,
        label: r.label ?? null,
        content: r.text ?? null,
        contentHash: sha256Hex(r.text ?? `file:${r.fileName}`),
        keywordsMatched: r.keywordsMatched,
        keywordGaps: r.keywordGaps,
        source: 'applyright',
        ...(occurredAt ? { sentAt: occurredAt } : {}),
      })
      .onConflictDoNothing({ target: [applicationResumes.applicationId, applicationResumes.contentHash] })
      .returning({ id: applicationResumes.id });
    resumeLogged = Boolean(row);
  }

  return {
    created,
    /** How an existing record was found, when one was reused. */
    matched: target ? target.level : null,
    resumeLogged,
    application: await getApplication(db, userId, applicationId),
  };
}

export function applyrightRouter(db: Db): Router {
  const router = Router();
  router.post('/applications', async (req, res) => {
    if (req.auth!.via !== 'token' || req.auth!.tokenKind !== 'applyright') {
      throw forbidden('Use an Applyright token from Settings → Applyright');
    }
    const result = await logApplyrightApplication(db, req.auth!.userId, parse(applyrightLogSchema, req.body));
    const { application, ...rest } = result;
    // Only what Applyright needs back; the full record stays in the app.
    res.status(result.created ? 201 : 200).json({ ...rest, application: { id: application.id, status: application.status, companyName: application.company?.name ?? null, roleTitle: application.roleTitle } });
  });
  return router;
}
