# Applyright

A Claude skill that applies to jobs for you the careful way: it reads the job description, fit-checks it, tailors **your** resume (one page, JD keywords in bold), verifies nothing was invented, then fills the application form in the browser with your own saved answers after you approve.

## What it does
- Tailors from a locked `profile.json` built from your real resume. It can reorder and re-emphasise, and it can reword bullets, but only using facts and numbers already in your profile. Anything else fails the build.
- Scores each role first (company type, stack, years, location) and spends effort on the ones likely to reply; low-odds roles are skipped with a reason.
- Reports keyword gaps honestly instead of stuffing in tools you have not used.
- Reads every tailored resume as the hiring manager would and keeps your title, dates and location line identical across the resume, form answers and job-portal profiles.
- Checks the PDF the way an ATS parses it: one page, sections in order, email and phone extractable.
- Applies through Claude's browser tools. It stops for CAPTCHAs, passwords and OTPs and never submits without your yes.
- Gets the application read: finds one real person (hiring manager, recruiter or a peer; an earlier contact first) and drafts a short note within LinkedIn's limit. You send it.
- Keeps follow-ups on time: shows what is due each session (10 days after applying, thank-you within a day of an interview), with drafts that never say "just checking in".
- Prepares interviews: a one-page brief per round, likely questions mapped to your own STAR stories, practice one question at a time, and a story bank that grows with each interview.
- Shows only new postings on repeat searches, suggests other titles your work fits, and compares which channels actually reply.

## Install (about a minute)
1. In Claude, open **Plugins** and click **Add > Add marketplace**.
2. Paste `https://github.com/Yash-Satankar/applytrail` (or `Yash-Satankar/applytrail`) and confirm.
3. Find **applyright** in the list and install it.
4. Start a new chat and say: **"set up applyright"**.

Fallbacks: **Add > Upload plugin** with a zip of this repository, or zip the `skills/applyright` folder as `applyright.skill` and add it under Skills (if your organization allows custom skills). Menu names can differ slightly between apps.

## Setup
1. Create a working folder for your own files (profile, answers, resumes). Personal data lives there, never in the installed plugin.
2. Ask Claude: "set up applyright". It reads your resume (and what Claude already knows about you, if memory is on), drafts `profile.json`, an answers bank and your preferences, and asks you to confirm every line.
3. Give it a job link: "apply to this".

Requirements: a Claude session that can run code or use a browser, so it can render the PDF. No scripts are installed with this plugin.

## Connect ApplyTrail (optional)
If you track applications in [ApplyTrail](https://github.com/Yash-Satankar/applytrail) (open source, self-hostable), Applyright can log every application it submits there: the JD, the answers you gave and the exact tailored resume (text, keywords matched and gaps). Later status emails update the same record, and when a recruiter calls weeks later you can see exactly what you sent.

1. In ApplyTrail: **Settings → Applyright → Connect Applyright**. Copy the URL and the token (shown once).
2. Tell Claude: "connect applyright to applytrail". It saves them to `applytrail.json` in your working folder (git-ignored).

The token can only log applications; it cannot read your tracker. Revoke it in ApplyTrail any time. If the tracker can't be reached, logs wait in `out/applytrail-pending.jsonl` and are sent on the next run.

## What it runs, reads and sends (full disclosure)
- **Runs:** nothing ships as code. The plugin is instructions and templates only. During a session Claude may write and run short code of its own to build and check your PDF, and may drive a browser to fill job forms.
- **Reads:** the resume you give it and, if memory is on, what Claude already knows about your career. It drafts your profile from these and asks you to confirm every line.
- **Writes:** only into a working folder you choose (profile, answers, preferences, applied log, tailored PDFs).
- **Sends:** nothing to the plugin author or any third party. Your details go only to the job sites you choose to apply on, and only after you approve each application. If you connect ApplyTrail, each approved application is also logged to the ApplyTrail server you connected (your own or one you chose), and to nothing else. It never types passwords, never creates accounts, and stops at CAPTCHAs and OTPs.
- **Retention:** files stay on your machine until you delete them. The plugin keeps no data itself.
- **Not for under-18s.**

## Privacy
Full policy: [Privacy](PRIVACY.md).

Your profile, answers, preferences, applied log, job configs, PDFs and `applytrail.json` (it holds a token) hold personal data. They are in `.gitignore`; keep them out of any public repository.

## Limits
- Portals change; some block automation. Claude hands over at logins and CAPTCHAs.
- Use it for well-matched roles. It is not a mass-apply bot.

## Credits
The outreach, follow-up cadence, story bank, seen-postings memory, adjacent titles and per-channel results in 1.7.0 were inspired by [career-ops](https://github.com/career-ops-hq/career-ops) (MIT License, Copyright (c) 2026 Santiago Fernández de Valderrama). Applyright's text is its own; no career-ops code or prompts are included.

MIT licensed.
