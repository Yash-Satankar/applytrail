# Changelog

## Unreleased

### Applyright 1.9.0
- **Visual check after the ATS checks** (`references/resume-build.md`, step 4c): every built resume is rendered to a PNG (`out/previews/`) and Claude looks at it for margins, alignment, divider lines, even spacing, page fill, readability and the header. Anything that looks off is fixed with layout changes or wording that still passes every truth check, rebuilt and looked at again (two rounds at most). The report includes the result and the preview image.

### Applyright 1.8.0
- **Section divider lines:** every resume now has a thin full-width line under each section heading (Summary, Skills, Experience, Projects, Achievements, Education). The line is drawn with CSS or `<hr>`, never typed characters, so ATS parsers read the same text as before; the parser-view check now also confirms no line characters leaked into the extracted text.

### Applyright 1.7.0
Ideas from [career-ops](https://github.com/career-ops-hq/career-ops) (MIT), rewritten for Applyright's rules (drafts only, nothing invented, canonical identity).
- **Outreach** (`references/outreach.md`): after a high-band submit, find one person to write to (an earlier contact in `contacts.md` first, then the hiring manager, the recruiter, a peer) from public pages, never a guessed name, and draft a three-sentence note shaped for who it is for, within LinkedIn's 200 or 300 characters. The user sends it.
- **Follow-ups** (`references/follow-ups.md`): a cadence (10 days after applying, 5 after an assessment, a thank-you within 24 hours of an interview, two follow-ups then `cold`), who it goes to, and drafts without filler. Each session starts with what is due. Uses ApplyTrail's Follow-ups inbox when connected.
- **Interview prep and story bank** (`references/interview-prep.md`, `templates/story-bank.template.md`): a one-page brief per round, likely questions by interviewer mapped to the user's own STAR+R stories, gaps turned into questions for the user, practice with feedback, and a debrief.
- **Faster searches:** `seen-postings.md` drops postings already looked at, adjacent titles (lateral, stretch, pivot) widen the search with the user's yes, and signs of stale or reposted postings are noted before any tailoring.
- **Results by channel:** the results review also compares replies per channel (5+ applications each) and with or without an outreach note, reporting what happened rather than why.
- The applied log gains a last column for outreach and follow-up dates (older lines read it as empty). `contacts.md`, `story-bank.md`, `seen-postings.md`, `targets.md` and `profiles.md` are git-ignored.

### ApplyTrail
- **Where replies come from** (Follow-ups screen, `GET /api/stats/channels`): applied, replies, interviews and median days to the first reply for each channel. Rates are compared only once a channel has 5 or more applications, and the screen says what happened, not why.

### Applyright 1.6.0
- **Fit score before any tailoring** (`references/fit-score.md`): hard stops (hard skips, years far over the band, a missing primary stack, pay under the floor, dead or duplicate postings), then a 0-100 score from the company tier in `targets.md`, must-have and nice-to-have coverage, years, location and channel, minus the screening signals the user's targets list. The band sets the effort: full tailoring with rewrites, reorder only, labelled stretch, or skip.
- **Results by tier:** the applied log records tier and score; about every 20 applications Claude counts replies and interviews per tier and suggests moving effort to the tiers that reply.
- **Hiring-manager pass, structured** (`references/hiring-manager-pass.md`): does the top third answer this JD, is every claim specific and true, which interview questions the resume invites, and a "would call: yes / maybe / no" verdict shown before approval.
- **Consistency check:** `profile.json` gains `experience_years`, `availability` and a `location` block whose `line` (for example "Open to remote; relocating to Pune / Bengaluru") is used word for word on the resume, in form answers and on portal profiles. The build fails if the headline drops `primary_role`, the location line differs or the stated years differ; the hiring-manager pass also compares form answers and the portal profile.
- **Faster runs:** steps renumbered 1-10 with cheap checks first; nothing is built or rewritten for a role that has not passed the fit score, and each file is read once, at the step that needs it.

### Applyright 1.5.0
- **Hiring-manager pass** before every resume is shown: what kind of developer it reads as in ten seconds, whether the headline matches the bullets, lines that invite doubt, and consistency with the user's canonical identity.
- **Consistency everywhere:** `profile.json` is the single source for role, headline, titles and dates; a new `profiles.md` (template included) tracks every job-portal profile and when it was last synced, and lists what to update when the master changes.
- **Where to apply:** platform guidance in job discovery (startup platforms where founders read profiles first, recruiter-matched platforms, LinkedIn outreach, mass boards for services and local roles) and a platforms table in the targets template.

### Applyright 1.4.0
- **Job discovery** (`references/job-discovery.md`): finds live roles from employers' own job boards first (Greenhouse, Lever and Ashby public APIs, careers-site search), filters by location, title and seniority, reads each description for years and must-have stack, and presents a ranked short list with a rough chance (high / medium / stretch) before tailoring.
- **Targets file** (`templates/targets.template.md`, kept as `references/targets.md`): company-type tiers, named target companies with gaps, what to deprioritise, recurring gaps and pay context, updated after each search.
- **Filling forms accurately:** one tab per application, read field limits before typing, verify values after filling, own-words policies respected (the user writes those answers; no "humanised" drafts), consents only with an explicit yes, honest per-part answers to combined questions, email applications only after approval.
- Portal notes for hiring platforms, LinkedIn top-choice marks, Naukri's apply chatbot and aggregated listings, and blocked browser access.
- Resume review: name relocation cities in the contact line.

### Applyright 1.3.0
- **Recruiter-style resume review** (`references/resume-review.md`): checks for a clear single identity, headline skills that only appear in side projects, unprovable claims ("zero incidents"), leadership phrasing that undersells, a latest role without results, unexplained gaps, an overlong skills list, missing baseline skills (CI/CD, cloud, containers, tests) and projects built on others' code. It runs at onboarding, every couple of weeks, and whenever the user shares feedback.
- **Feedback flow:** resume feedback is discussed first, mapped to the checklist, and only applied after the user answers and approves the changed lines; the old profile is backed up.
- **Onboarding asks what recruiters ask:** primary role, outcome numbers for the latest role, team size and leadership scope, where each headline skill was used, the exact CI/cloud/test tools used, and one-line reasons for gaps and short stints.
- **Build report** now lists non-blocking quality warnings; the font floor before dropping content is 9.4 pt (was 8.6 pt).
- `profile.example.json` gains `primary_role` and a `built_on_others_code` flag for projects.

## 1.1.0 (ApplyTrail)

### ApplyTrail
- ShortList (the tracker) and Applyright (the Claude plugin) are now one project, **ApplyTrail**, in one repository. The tracker is at the root, the plugin in `plugin/`; both histories are kept. Install the plugin from the `Yash-Satankar/applytrail` marketplace.
- The Applyright plugin's connection file is now `applytrail.json` (was `shortlist.json` in the unreleased bridge).

### Applyright bridge
- **Log applications from Applyright.** Settings → Applyright creates a token that can only call `POST /api/integrations/applyright/applications`. After you approve and submit an application in Claude, Applyright logs it: company, role, link, JD, the answers you gave and the exact tailored resume (file name, text, keywords matched and gaps).
- Same posting → same record (no duplicates); a job you saved earlier moves to Applied on the timeline with the source "Applyright".
- **Resume sent** on each application's Q&A tab: every tailored version you sent for that job, so "what did I send them?" has an answer when a recruiter calls weeks later. Included in the data export.
- API tokens now have a kind (`extension` or `applyright`); each kind reaches only its own endpoints.

## 1.0.0 (self-hostable release)

The first public release. Everything below is optional and can be switched off per server (`FEATURE_*`) and per user (Settings → Features).

### Tracking
- Applications with company, role, location, work mode, salary, source, notes and an append-only status timeline (every change shows its source and confidence; undo and review).
- Job description snapshots, screening answers per application, a standard answer library, and a profile (resume text, experience, notice period, relocation; CTC encrypted).
- Follow-ups inbox: changes to review, follow-ups due, post-interview check-ins and ghosting suggestions.
- Kanban board, search across roles, notes, JDs and answers, and spreadsheet import with a dry run.
- Installable PWA with an Android share target ("Share → ShortList" opens quick-add, prefilled).

### Automatic updates
- **Chrome extension "ShortList"**: saves job pages (LinkedIn, Naukri, Greenhouse, Lever, Workday, and a generic reader); detects submitted applications with an in-page Undo; syncs your applications list from job portals as proposals you review. Every site is off by default. It can also point at a self-hosted server.
- **Email updates**: reads a dedicated mailbox (IMAP, read-only, every 5 minutes) or a per-user forwarding address (Postmark inbound). It classifies job emails (received, viewed, assessment, interview, rejected, offer), matches them to applications, and proposes status changes through the shared rules. A failing mailbox shows in Settings and Follow-ups.
- **Applications from confirmation emails**: a job portal's "application sent / received" email (LinkedIn, Naukri, Greenhouse, Lever, Workday, SmartRecruiters, Ashby, SuccessFactors) for a job you don't track creates it as Applied (undoable), after the duplicate check; the job's link is stored, so later saves find it. Other unmatched emails can be turned into a new application, pre-filled from the email.

### AI (bring your own key)
- Keys for Anthropic, Groq, Together or any OpenAI-compatible endpoint, encrypted and never shown again. Per-task models, a monthly cap in your currency, and a usage view.
- **Interview prep packs** from the JD, your resume and your answers, stored encrypted, marked outdated when an input changes, with the estimated cost shown before generating.
- **Follow-up drafts**: email (opens in your mail app), LinkedIn connection note (character limit enforced) and LinkedIn message. Never sent for you.
- **Ask my job search** (Ctrl/Cmd+K): counting questions answered exactly by the database, other questions answered from your records with citations. Including emails is opt-in.

### Accounts and self-hosting
- `SIGNUP_MODE` (closed, invite, open), first-run setup screen, admin invite links, email verification and password reset over SMTP, `pnpm user:role`.
- Settings → Your data: export everything (JSON) or your applications (CSV), and delete your account.
- Per-user rate limits on expensive endpoints. Admins see recent server errors (sanitized) in Settings.
- `docker compose --profile app up -d` runs Postgres and the app; migrations run on start. `.env.example` documents every variable.
- Public demo mode: fictional data, read-only, AI without provider calls.

### Quality
- CI: typecheck, ESLint, unit and integration tests against Postgres, a 20-question Ask eval, Playwright end-to-end tests (phone and desktop), web build, extension release zip, a production-build check, and a full-history secret scan.
- Route-level code splitting (main bundle 247 kB).

### Upgrading from a pre-release build
Migrations `0014`–`0017` add: email-poll health, prep packs, the error log, and accounts (existing users are marked email-verified). New variables all have safe defaults. See [docs/UPGRADING.md](docs/UPGRADING.md).
