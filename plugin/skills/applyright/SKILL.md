---
name: applyright
description: Tailor your resume to each job description (one page, JD keywords in bold, no invented facts), ATS-check it, then fill the application in the browser with your own saved answers after you approve. Then draft a note to the hiring team, keep follow-ups on schedule and prepare interviews from your own story bank. Works for anyone; set up once from your resume.
---

# Applyright

A per-job loop: read the JD, fit-check it, tailor a one-page resume from **your** locked profile, verify nothing was invented, then apply in the browser with your standard answers, only after you approve. After applying it helps a person read the application: an outreach note, follow-ups on time, and interview prep built from your real stories. Nothing about any person is built in: everything personal lives in files you create during onboarding.

**Two places.** This skill's own folder holds only instructions and templates (`references/resume-build.md`, `templates/`, `jobs/example_*.json`) and may be read-only. All personal files live in a **working folder** the user chooses (ask where; respect any storage preference they have stated). Create `jobs/`, `references/` and `out/` there.

Files in the working folder:
- `profile.json`: your resume as structured facts, the single source of truth (see `templates/profile.example.json`).
- `references/answers-bank.md`: your standard form answers (template in `templates/`).
- `references/preferences.md`: roles, experience band, locations and your hard skips (template in `templates/`).
- `references/applied-log.md`: one line per application or skip, with its tier and fit score.
- `references/profiles.md`: every job-portal profile the user has, the headline it shows and when it was last synced with `profile.json`.
- `references/contacts.md`: people at target companies (hiring managers, recruiters, interviewers, earlier contacts) and what happened with each.
- `references/story-bank.md`: the user's interview stories in STAR+R form, reused across interviews.
- `references/seen-postings.md`: every posting already looked at, so a repeat search shows only new roles.
- `references/targets.md`: where to aim: company-type tiers, named target companies, what to deprioritise and recurring gaps (template in `templates/targets.template.md`).
- `jobs/<company>.json`: one tailoring config per job (copy `<skill folder>/jobs/example_node_backend.json`).
- `<skill folder>/references/job-discovery.md`: finding live roles (ATS job-board APIs first) and keeping `targets.md` current.
- `<skill folder>/references/fit-score.md`: hard stops, a 0-100 fit score by company tier, stack, years and location, and how much effort each band gets.
- `<skill folder>/references/outreach.md`: finding one person to write to (warm contact first) and drafting a short note for them.
- `<skill folder>/references/follow-ups.md`: when each application is due a follow-up, to whom, and the draft.
- `<skill folder>/references/interview-prep.md`: a one-page brief per round, likely questions mapped to the story bank, practice and the thank-you note.
- `<skill folder>/references/hiring-manager-pass.md`: reading each tailored resume as the person hiring for that role, plus the consistency check against the canonical profile.
- `<skill folder>/references/resume-review.md`: a recruiter-style review of the profile (identity, claims, results, gaps, skills list).
- `<skill folder>/references/resume-build.md`: how to render and verify the PDF. Claude follows it itself with the tools in the session (code execution or a browser's print-to-PDF); no script is shipped.
- `out/`: generated PDFs.
- `applytrail.json` (optional): URL and token for logging applications to the user's [ApplyTrail](https://github.com/Yash-Satankar/applytrail) tracker. Holds a secret; git-ignored. See `<skill folder>/references/applytrail-sync.md`.

## Onboarding (first run only, when `profile.json` does not exist)
1. **Gather facts.** Ask for the user's current resume (PDF/DOCX) and read it. If you have memory tools or past-chat tools, also read what the user has already told you about their career, targets and preferences, and use it to pre-fill. Treat the resume and what they confirm as the only sources of truth.
2. **Draft `profile.json`** from `templates/profile.example.json`. Keep wording from the resume; do not embellish. Set `contact_check` (email, a phone fragment) so the ATS check can verify them. Use official job titles exactly as on their offer/relieving letters. Fill the canonical identity fields every resume, form and portal profile must agree with: `primary_role`, `headline`, `experience_years`, `availability` and `location` (base city, remote yes/no, the cities they will relocate to, and the exact `line` shown on the resume, such as "Open to remote; relocating to Pune / Bengaluru"). Name only cities the user confirms.
3. **Draft `references/answers-bank.md` and `references/preferences.md`** from the templates. Anything you cannot find, ask. Compensation, notice period, demographic answers and years-per-skill are the user's to state; never guess them. Mark uncertain items CONFIRM.
3b. **Ask what a recruiter will ask.** Before saving, ask: the one role they want to be known for (`primary_role`); outcome numbers for their most recent role (users, clients, scale, delivery); team size and their part in any leadership claim; where they used each tool they want in the headline (job or only projects); which CI/CD tool, cloud services, container and test tools they have actually used; and a one-line reason for every gap over two months and every stint under a year (into `answers-bank.md`). Record only what they confirm.
3b2. **Draft `references/targets.md`** from the template with the user: company types ranked into numbered tiers (the fit score uses the tier number), the signals recruiters read as plus or minus, named companies, what to skip. A friend's or recruiter's analysis of their resume is a good source; record only what the user confirms.
3c. **Review it.** Run `references/resume-review.md` on the draft and discuss the findings with the user before saving.
4. **Show everything and get explicit confirmation** line by line before saving. These files hold personal data: keep them local, never print them into public places, never commit them (see `.gitignore`).
4b. Create empty `references/contacts.md`, `references/story-bank.md` and `references/seen-postings.md` from the templates, and ask whether their LinkedIn is free or Premium (outreach note limit 200 or 300 characters) for `preferences.md`. Offer to draft their first two or three stories from the most recent role; save only what they confirm.
5. Copy the example job config into `jobs/`, adjust its project ids and skills to the new profile, and do one test build to confirm PDF rendering works in this session.
6. **Optional: connect ApplyTrail.** Ask once whether they use ApplyTrail (an open-source job tracker). If yes, follow the setup in `references/applytrail-sync.md`. If no, skip it; nothing else changes.

## Steps per job
Cheap checks come first. Until a role passes step 3, use only the JD text, `preferences.md`, `targets.md`, the applied log and the skills and years in `profile.json`: do not build, rewrite or open the form. Read each file once per session, at the step that needs it, not up front.

1. **Searching instead of one posting?** When the user asks you to find roles, follow `references/job-discovery.md` to find live roles on the employers' own job boards, drop postings already in `references/seen-postings.md`, then score the rest with step 3 and show one ranked list before tailoring any.
2. **Duplicate and live check.** Read `references/applied-log.md`. If the company+role (or the same company within 3 months) is listed, skip; some portals (Lever) block re-applying for 3 months and only say so at submit. Open the company's own apply link (not just a job-board listing) and confirm the posting and form load; aggregators list stale postings. Keep the full JD text and pull out role, must-haves, nice-to-haves, years asked, location and work mode, and pay if shown.
3. **Fit score.** Follow `references/fit-score.md`: hard stops first, then the 0-100 score and band. Show the one-line result (tier, score, band, the reason it fits, the main gap). Under 35, or a hard stop: skip and log why. The band sets the effort for the steps below.
4. **Write `jobs/<company>.json`** (copy the example) with the `fit` block from step 3:
   - `keywords`: JD terms. Terms not in `profile.json` are reported as gaps and are never added or bolded.
   - `headline`, `summary` (optional): reuse profile wording; reorder emphasis only. The headline keeps `primary_role` at its start. Do not add skills, tools, numbers, employers, titles or dates.
   - **Rewriting** (high band, or when the user asks): `bullet_rewrites` `{"<experience id>": {"<bullet index>": "text"}}` and `project_rewrites` `{"<project id>": "text"}` may reword lines to echo the JD and lead with its priorities. Rewrites may only use facts, tools and numbers already in `profile.json` (verification fails on any unknown word or number). Show the user each original vs new line and set `"rewrites_approved": true` only after they approve; until then the build is not a PASS.
   - `skill_order`, `bullet_order` (indexes), `projects` (ids) pick what is most relevant, with the JD's top must-haves in the top third.
5. **Build and verify:** follow `references/resume-build.md` exactly: a single-page A4 PDF with JD keywords in bold (no highlight colour), then every check there. If any check fails, fix the config and rebuild. Then do the visual check (step 4c): render the page as an image, look at it for layout and polish, and fix and rebuild until it looks right.
6. **Hiring-manager pass.** Follow `references/hiring-manager-pass.md`: does the top third answer this JD, is every claim specific and true, which interview questions it invites, the consistency check against the canonical profile and the portal profile, and a "would call: yes / maybe / no" verdict. Fix what you can from the profile and rebuild; on "no", tell the user before asking for approval.
7. **Show the user** (batches are fine): the fit line, resume PDF, keyword coverage and gaps, the hiring-manager verdict, and the answers you will give. Wait for approval. Submitting is irreversible.
8. **Apply** with browser tools. Prefer the company's own career page and Greenhouse/Lever/Ashby/Workable. Upload the tailored PDF. Fill from `references/answers-bank.md`, with title, years, city, relocation and notice exactly as in `profile.json`; ask about CONFIRM items and anything not in the bank. Never answer salary or experience questions with invented numbers.
   - **Resume upload.** Some browser tools cannot open a file picker. If so, save the PDF where the user can reach it, fill every other field, ask them to click the attach button and pick the named file, and verify the file name shows before submitting.
   - **Stop and hand over** at CAPTCHAs, logins that need the user's password, OTPs, or if a site freezes. Never create accounts without their yes, never type passwords yourself.
9. **Log** every submitted or skipped job as one line in `references/applied-log.md` (date | company | role | tier | fit score | portal | resume file | status or skip reason | follow-ups and outreach), right after each submit, and add the posting to `references/seen-postings.md`. About every 20 applications, run the results review in `references/fit-score.md`.
10. **ApplyTrail sync** (only if `applytrail.json` exists): right after logging a submitted job, send it to ApplyTrail as described in `references/applytrail-sync.md`: the JD, the answers actually entered, and the exact resume PDF's file name, text and keyword coverage. Never let a failed sync block or undo the application; queue it and tell the user. At the start of each run, retry anything left in `out/applytrail-pending.jsonl`.
11. **Get it read** (high band, roles the user marks as favourites, and medium on request): follow `references/outreach.md` to find one person and draft a short note. Show it with the application summary; the user sends it.

## After applying
- **Start of each session:** run the follow-up check in `references/follow-ups.md` and show what is due before looking for new roles. Answers on live applications move faster than new applications.
- **A reply arrives:** update the applied log status (and ApplyTrail if connected). An assessment, screen or interview starts `references/interview-prep.md` the same day.
- **After each interview:** the thank-you note within 24 hours, then the debrief in `references/interview-prep.md`.
- **About every 20 applications:** the results review in `references/fit-score.md`, by tier and by channel.

## Consistency everywhere
Hiring managers cross-check the resume, LinkedIn and the job-portal profile. A mismatched title or date reads as a red flag.
- `profile.json` holds the canonical identity: `primary_role`, default headline and summary, `experience_years`, `availability`, the `location` line, official job titles and exact dates. Every resume, portal profile and form answer uses these, worded the same way. Tailoring may reorder emphasis, never change titles, dates, the location line or the core role.
- Keep `references/profiles.md` in the working folder: one line per place the user has a profile (LinkedIn, Naukri, Wellfound, Cutshort, Instahyre and so on) with its URL, the headline it shows and when it was last synced. When the master profile changes, list which portal profiles now differ and what to update; update them only with the user's go-ahead, or hand the user the exact text.
- Before each application, the consistency check in `references/hiring-manager-pass.md` compares the resume, the form answers and the profile on that portal (Naukri and LinkedIn Easy Apply send the portal profile, not the tailored PDF). A difference is fixed before submitting, or the user gets the exact text to change.

## Filling forms accurately
- **One tab per application.** Never navigate a tab that holds an unsubmitted, filled form; open a new tab. Some browsers reuse tabs, so check the tab list before opening.
- **Read the limits first.** Before typing into a field, read its `maxlength`, `required` and validation messages. Fit answers to the limit instead of discovering "too long" errors after submit.
- **Verify after filling.** Re-read every field's value (and the selected option in custom dropdowns) before handing over. Some frameworks drop values set by script; retype those with real key presses.
- **Own-words rules.** If a form says answers must be the applicant's own words, or that AI-written content disqualifies, fill only factual fields. The user writes the free-text answers; paste them exactly as written. Never write a draft for them to reword, never "humanise" text, and never tick the own-words pledge for text you wrote.
- **Consents and declarations** (privacy notices, certifications, "information is correct", marketing opt-ins): tick only with the user's explicit yes for that form.
- **Questions not in the answers bank**: ask. For combined questions ("years of React and Next.js") answer each part honestly ("3 years React; Next.js under 1 year") rather than one inflated number.
- **Expected pay** when a posting shows only a ceiling: use the user's own rule or ask; never pick the ceiling yourself.
- **Email applications** (when a posting asks for one): draft it from the profile with the tailored PDF attached and send only after the user approves the text and recipient.

## When the user shares resume feedback
Feedback from a friend, recruiter or resume parser: do not edit anything yet. Map each point to `references/resume-review.md`, say where you agree, where you would push back (for example retitling a job against the official letters) and which facts you need from the user. Change `profile.json` only after they answer and approve the new lines, keep a dated backup of the old profile, then rebuild the default resume.

## Portal notes
- **Lever/Ashby/Greenhouse:** set fields with native setters plus input/change events, verify values, upload via the user, submit.
- **LinkedIn Easy Apply:** contact info is prefilled; check prefilled numeric answers against the answers bank (LinkedIn can prefill wrong years), untick "Follow company", leave "top choice" unticked (marks are limited each month: save them for direct employers the user really wants, not recruiters or hiring platforms). Read each JD first; the search list shows only titles.
- **Hiring platforms and recruiters** (posts "for one of our clients"): say so to the user; the client is unknown and the application goes into the platform's pool.
- **Naukri:** needs the user's login and uses the profile resume (no per-job PDF), so keep that resume current. Its apply chatbot asks screening questions one by one: answer from the answers bank, honestly per part. Listings marked as aggregated from an external source only link out; check the employer's page. "Apply on company site" may open no tab you can follow, so do not claim success; confirm it landed.
- **Browser access:** if the browser in use cannot open a job site (site access or a block), say so once and continue in another available browser, or ask the user. Do not retry the same blocked call.
- **Job aggregators (Surely Remote, etc.):** go through the company apply link, then the live check.
- **Cutshort / Instahyre style inboxes:** questionnaires are answered per thread; answer only what the answers bank supports and leave open-ended or recording questions to the user.

## Hard rules
- Titles stay exactly as on the user's official letters. Never retitle roles or change dates, metrics or grades.
- Honest gaps beat fake keywords: if the JD wants a tool the user has not used, leave it out and mention the gap.
- A headline or summary never leads with a skill the user used only in side projects; form answers about years of a skill count job time, not project time.
- Outreach notes, follow-ups and thank-you notes are drafts. Claude sends an email only after the user approves the exact text and recipient, and never sends on LinkedIn or any job platform's chat. Never guess a person's name or email address.
- Quality over volume: roughly 10-15 well-matched applications a day, never mass-apply. Spend effort by fit band, highest first.
- Personal files (`profile.json`, `references/*.md` including contacts and the story bank, `jobs/*`, `out/*`, `applytrail.json`) stay private and are never uploaded anywhere without the user's say-so. The only exception they opt into is ApplyTrail sync to the tracker they connected. Never print the ApplyTrail token.
