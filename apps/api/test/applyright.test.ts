import { eq } from 'drizzle-orm';
import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { closeDb, getDb } from '../src/db/client';
import { apiTokens } from '../src/db/schema';
import { createUser } from '../src/users/service';
import { ORIGIN, resetDb } from './helpers';

const db = getDb();
const app = createApp({ db });
const PASSWORD = 'correct horse battery';
const JOB_URL = 'https://jobs.lever.co/acme/1f2e3d4c-0000-4000-8000-000000000001';

async function login(email: string) {
  const agent = request.agent(app);
  await agent.post('/api/auth/login').set('Origin', ORIGIN).send({ email, password: PASSWORD }).expect(200);
  const create = (kind?: string) => agent.post('/api/auth/tokens').set('Origin', ORIGIN).send({ name: kind ?? 'ext', ...(kind ? { kind } : {}) });
  const token = (await create('applyright').expect(201)).body.token.token as string;
  return { agent, token, create };
}
type Who = Awaited<ReturnType<typeof login>>;

const RESUME_TEXT = 'Asha Rao — Backend Developer\nNode.js, Express, PostgreSQL, Redis';
const payload = (over: Record<string, unknown> = {}) => ({
  companyName: 'Acme',
  roleTitle: 'Backend Engineer (Node.js)',
  jobUrl: JOB_URL,
  sourceDetail: 'Lever',
  appliedOn: '2026-12-10',
  jd: 'We need Node.js, PostgreSQL and Kafka.',
  answers: [
    { question: 'Notice period', answer: 'Immediate' },
    { question: 'Years of Node.js', answer: '3' },
  ],
  resume: { fileName: 'Asha_Rao_Acme.pdf', label: 'acme-node v1', text: RESUME_TEXT, keywordsMatched: ['Node.js', 'PostgreSQL'], keywordGaps: ['Kafka'] },
  ...over,
});

const log = (who: Who, body: Record<string, unknown>, token = who.token) =>
  request(app).post('/api/integrations/applyright/applications').set('Authorization', `Bearer ${token}`).send(body);
const detail = async (who: Who, id: string) => (await who.agent.get(`/api/applications/${id}`).expect(200)).body.application;

let a: Who;
beforeEach(async () => {
  await resetDb();
  await createUser(db, { email: 'a@example.com', password: PASSWORD });
  await createUser(db, { email: 'b@example.com', password: PASSWORD });
  a = await login('a@example.com');
});
afterAll(closeDb);

describe('Applyright log', () => {
  it('creates an Applied record with the JD, answers and the exact resume sent', async () => {
    const res = await log(a, payload());
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ created: true, matched: null, resumeLogged: true, application: { status: 'applied', companyName: 'Acme' } });

    const d = await detail(a, res.body.application.id);
    expect(d).toMatchObject({ status: 'applied', appliedOn: '2026-12-10', source: 'lever' });
    expect(d.timeline).toHaveLength(1);
    expect(d.timeline[0]).toMatchObject({ toStatus: 'applied', source: 'applyright', disposition: 'applied' });
    expect(d.jd).toMatchObject({ source: 'applyright', content: expect.stringContaining('Kafka') });
    expect(d.answers.map((x: { question: string }) => x.question)).toEqual(['Notice period', 'Years of Node.js']);
    expect(d.resumes).toHaveLength(1);
    expect(d.resumes[0]).toMatchObject({ fileName: 'Asha_Rao_Acme.pdf', label: 'acme-node v1', content: RESUME_TEXT, keywordsMatched: ['Node.js', 'PostgreSQL'], keywordGaps: ['Kafka'], source: 'applyright' });
    expect(d.resumes[0].contentHash).toBeUndefined();
  });

  it('logging the same posting again reuses the record and does not duplicate the resume', async () => {
    const first = await log(a, payload()).expect(201);
    const again = await log(a, payload()).expect(200);
    expect(again.body).toMatchObject({ created: false, matched: 'exact', resumeLogged: false, application: { id: first.body.application.id } });
    const d = await detail(a, first.body.application.id);
    expect(d.resumes).toHaveLength(1);
    expect(d.jdHistory).toHaveLength(1);

    // A different tailored version for the same job is kept as a second version.
    const v2 = await log(a, payload({ resume: { fileName: 'Asha_Rao_Acme_v2.pdf', text: `${RESUME_TEXT}\nKafka basics` } })).expect(200);
    expect(v2.body.resumeLogged).toBe(true);
    expect((await detail(a, first.body.application.id)).resumes).toHaveLength(2);
  });

  it('moves a job saved earlier (e.g. clipped with the extension) to Applied instead of duplicating it', async () => {
    const saved = (await a.agent.post('/api/applications').set('Origin', ORIGIN).send({ companyName: 'Acme', roleTitle: 'Backend Engineer (Node.js)', status: 'saved' }).expect(201)).body.application;
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    const res = await log(a, payload({ jobUrl: null, appliedOn: today })).expect(200);
    expect(res.body).toMatchObject({ created: false, matched: 'likely', application: { id: saved.id, status: 'applied' } });
    const d = await detail(a, saved.id);
    expect(d.timeline.at(-1)).toMatchObject({ fromStatus: 'saved', toStatus: 'applied', source: 'applyright', note: 'Submitted with Applyright' });
  });

  it('records a prepared-but-not-sent job as Saved', async () => {
    const res = await log(a, payload({ status: 'saved', appliedOn: null })).expect(201);
    expect((await detail(a, res.body.application.id)).status).toBe('saved');
  });

  it('rejects bad input', async () => {
    const res = await log(a, { roleTitle: 'x' });
    expect(res.status).toBe(400);
  });
});

describe('Applyright token scope', () => {
  it('can only reach the log endpoint (and self-revoke)', async () => {
    await request(app).get('/api/applications').set('Authorization', `Bearer ${a.token}`).expect(403);
    await request(app).get('/api/profile').set('Authorization', `Bearer ${a.token}`).expect(403);
    await request(app).post('/api/auth/tokens').set('Authorization', `Bearer ${a.token}`).send({ name: 'x' }).expect(403);
    await request(app).post('/api/auth/tokens/self/revoke').set('Authorization', `Bearer ${a.token}`).expect(204);
    await log(a, payload()).expect(401);
  });

  it('an extension token cannot use the Applyright endpoint, and a session cannot either', async () => {
    const ext = (await a.create().expect(201)).body.token.token as string;
    await log(a, payload(), ext).expect(403);
    await a.agent.post('/api/integrations/applyright/applications').set('Origin', ORIGIN).send(payload()).expect(403);
  });

  it('is created with kind applyright, listed with its kind, and only the hash is stored', async () => {
    const list = (await a.agent.get('/api/auth/tokens').expect(200)).body.tokens;
    expect(list).toEqual([expect.objectContaining({ kind: 'applyright', name: 'applyright' })]);
    const rows = await db.select().from(apiTokens).where(eq(apiTokens.kind, 'applyright'));
    expect(rows[0]!.tokenHash).not.toBe(a.token);
  });

  it("logs into the token owner's tracker only", async () => {
    const b = await login('b@example.com');
    const res = await log(b, payload()).expect(201);
    await a.agent.get(`/api/applications/${res.body.application.id}`).expect(404);
  });
});
