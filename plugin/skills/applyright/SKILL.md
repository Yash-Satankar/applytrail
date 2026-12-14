---
name: applyright
description: Tailor your resume to each job description (one page, JD keywords in bold, no invented facts), ATS-check it, then fill the application in the browser with your own saved answers after you approve. Works for anyone; set up once from your resume.
---

# Applyright

A per-job loop: read the JD, fit-check it, tailor a one-page resume from **your** locked profile, verify nothing was invented, then apply in the browser with your standard answers, only after you approve. Nothing about any person is built in: everything personal lives in files you create during onboarding.

**Two places.** This skill's own folder holds only instructions and templates (`references/resume-build.md`, `templates/`, `jobs/example_*.json`) and may be read-only. All personal files live in a **working folder** the user chooses (ask where; respect any storage preference they have stated). Create `jobs/`, `references/` and `out/` there.

Files in the working folder:
- `profile.json`: your resume as structured facts, the single source of truth (see `templates/profile.example.json`).
- `references/answers-bank.md`: your standard form answers (template in `templates/`).
- `references/preferences.md`: roles, experience band, locations and your hard skips (template in `templates/`).
- `references/applied-log.md`: one line per application or skip.
- `jobs/<company>.json`: one tailoring config per job (copy `<skill folder>/jobs/example_node_backend.json`).
- `<skill folder>/references/resume-review.md`: a recruiter-style review of the profile (identity, claims, results, gaps, skills list).
- `<skill folder>/references/resume-build.md`: how to render and verify the PDF. Claude follows it itself with the tools in the session (code execution or a browser's print-to-PDF); no script is shipped.
- `out/`: generated PDFs.
- `applytrail.json` (optional): URL and token for logging applications to the user's [ApplyTrail](https://github.com/Yash-Satankar/applytrail) tracker. Holds a secret; git-ignored. See `<skill folder>/references/applytrail-sync.md`.

## Onboarding (first run only, when `profile.json` does not exist)
1. **Gather facts.** Ask for the user's current resume (PDF/DOCX) and read it. If you have memory tools or past-chat tools, also read what the user has already told you about their career, targets and preferences, and use it to pre-fill. Treat the resume and what they confirm as the only sources of truth.
2. **Draft `profile.json`** from `templates/profile.example.json`. Keep wording from the resume; do not embellish. Set `contact_check` (email, a phone fragment) so the ATS check can verify them. Use official job titles exactly as on their offer/relieving letters.
3. **Draft `references/answers-bank.md` and `references/preferences.md`** from the templates. Anything you cannot find, ask. Compensation, notice period, demographic answers and years-per-skill are the user's to state; never guess them. Mark uncertain items CONFIRM.
3b. **Ask what a recruiter will ask.** Before saving, ask: the one role they want to be known for (`primary_role`); outcome numbers for their most recent role (users, clients, scale, delivery); team size and their part in any leadership claim; where they used each tool they want in the headline (job or only projects); which CI/CD tool, cloud services, container and test tools they have actually used; and a one-line reason for every gap over two months and every stint under a year (into `answers-bank.md`). Record only what they confirm.
3c. **Review it.** Run `references/resume-review.md` on the draft and discuss the findings with the user before saving.
4. **Show everything and get explicit confirmation** line by line before saving. These files hold personal data: keep them local, never print them into public places, never commit them (see `.gitignore`).
5. Copy the example job config into `jobs/`, adjust its project ids and skills to the new profile, and do one test build to confirm PDF rendering works in this session.
6. **Optional: connect ApplyTrail.** Ask once whether they use ApplyTrail (an open-source job tracker). If yes, follow the setup in `references/applytrail-sync.md`. If no, skip it; nothing else changes.

## Steps per job
0. **Duplicate check.** Read `references/applied-log.md`. If the company+role (or the same company within 3 months) is listed, skip. Some portals (Lever) block re-applying for 3 months and only say so at submit.
1. **Read the JD** (open the URL, keep the full text). Extract role, must-haves, nice-to-haves, experience asked, location/work mode, salary if shown.
1b. **Live check.** Open the company's own apply link (not just the job-board listing) and confirm the posting and form load. Aggregators list stale postings; skip dead links.
2. **Fit gate.** Apply `references/preferences.md`: skip and say why if the role breaks a hard skip, asks for more than the user's experience band, is "remote" but really on-site, or needs a stack/domain the user has not used. Otherwise continue.
3. **Write `jobs/<company>.json`** (copy the example):
   - `keywords`: JD terms. Terms not in `profile.json` are reported as gaps and are never added or bolded.
   - `headline`, `summary` (optional): reuse profile wording; reorder emphasis only. Do not add skills, tools, numbers, employers, titles or dates.
   - **Rewriting** (optional): `bullet_rewrites` `{"<experience id>": {"<bullet index>": "text"}}` and `project_rewrites` `{"<project id>": "text"}` may reword lines to echo the JD and lead with its priorities. Rewrites may only use facts, tools and numbers already in `profile.json` (verification fails on any unknown word or number). Show the user each original vs new line and set `"rewrites_approved": true` only after they approve; until then the build is not a PASS.
   - `skill_order`, `bullet_order` (indexes), `projects` (ids) pick what is most relevant.
4. **Build and verify:** follow `references/resume-build.md` exactly: a single-page A4 PDF with JD keywords in bold (no highlight colour), then every check there (one page, sections in order, email/phone extract, no unknown words, no numbers outside the profile, facts untouched, rewrites approved). If any check fails, fix the config and rebuild. Look at the PDF once.
5. **Show the user** (batches are fine): job summary, resume PDF, keyword coverage and gaps, the answers you will give. Wait for approval. Submitting is irreversible.
6. **Apply** with browser tools. Prefer the company's own career page and Greenhouse/Lever/Ashby/Workable. Upload the tailored PDF. Fill from `references/answers-bank.md`; ask about CONFIRM items and anything not in the bank. Never answer salary or experience questions with invented numbers.
6b. **Resume upload.** Some browser tools cannot open a file picker. If so, save the PDF where the user can reach it, fill every other field, ask them to click the attach button and pick the named file, and verify the file name shows before submitting.
7. **Stop and hand over** at CAPTCHAs, logins that need the user's password, OTPs, or if a site freezes. Never create accounts without their yes, never type passwords yourself.
8. **Log** every submitted or skipped job as one line in `references/applied-log.md` (date, company, role, portal, resume file, status or skip reason), right after each submit.
8b. **ApplyTrail sync** (only if `applytrail.json` exists): right after logging a submitted job, send it to ApplyTrail as described in `references/applytrail-sync.md`: the JD, the answers actually entered, and the exact resume PDF's file name, text and keyword coverage. Never let a failed sync block or undo the application; queue it and tell the user. At the start of each run, retry anything left in `out/applytrail-pending.jsonl`.

## When the user shares resume feedback
Feedback from a friend, recruiter or resume parser: do not edit anything yet. Map each point to `references/resume-review.md`, say where you agree, where you would push back (for example retitling a job against the official letters) and which facts you need from the user. Change `profile.json` only after they answer and approve the new lines, keep a dated backup of the old profile, then rebuild the default resume.

## Portal notes
- **Lever/Ashby/Greenhouse:** set fields with native setters plus input/change events, verify values, upload via the user, submit.
- **LinkedIn Easy Apply:** contact info is prefilled; check prefilled numeric answers against the answers bank (LinkedIn can prefill wrong years), untick "Follow company", leave "top choice" unticked. Read each JD first; the search list shows only titles.
- **Naukri:** needs the user's login and uses the profile resume. "Apply on company site" may open no tab you can follow, so do not claim success; confirm it landed.
- **Job aggregators (Surely Remote, etc.):** go through the company apply link, then the live check.
- **Cutshort / Instahyre style inboxes:** questionnaires are answered per thread; answer only what the answers bank supports and leave open-ended or recording questions to the user.

## Hard rules
- Titles stay exactly as on the user's official letters. Never retitle roles or change dates, metrics or grades.
- Honest gaps beat fake keywords: if the JD wants a tool the user has not used, leave it out and mention the gap.
- A headline or summary never leads with a skill the user used only in side projects; form answers about years of a skill count job time, not project time.
- Quality over volume: roughly 10-15 well-matched applications a day, never mass-apply.
- Personal files (`profile.json`, `references/*.md`, `jobs/*`, `out/*`, `applytrail.json`) stay private and are never uploaded anywhere without the user's say-so. The only exception they opt into is ApplyTrail sync to the tracker they connected. Never print the ApplyTrail token.
