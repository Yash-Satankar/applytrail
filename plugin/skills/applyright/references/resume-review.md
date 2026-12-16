# Reviewing the profile like a recruiter

Truthful tailoring (see `resume-build.md`) stops invented facts. It does not stop a resume that is true but reads badly. This checklist catches that. It comes from real recruiter feedback on resumes built with this plugin.

Run it:
- once during onboarding, after `profile.json` is drafted;
- whenever the user shares feedback on their resume (from a friend, a recruiter or a resume parser): map each point of the feedback to an item below, discuss it with the user first, and change nothing until they agree;
- about every two weeks while the user is applying, or when they get many rejections without interviews.

Report each finding as **what a recruiter will think**, **why**, and **what fact you need from the user to fix it**. Never fix a finding by inventing or inflating anything; ask.

## 1. One clear identity
- `profile.json` has one `primary_role` (for example "Backend Developer (Node.js, TypeScript)"). The default headline states it. Tailored headlines may shift emphasis for a job, but must not turn the user into a different kind of developer.
- Warn when job titles, headline and skills point in different directions (for example Flutter titles, a "React & Node.js" headline and Go, Python and AI in the skills). Ask the user which direction they want; the rest of the profile should support it.

## 2. Every headline skill is backed by a job
- Each tool named in the headline or summary must appear in at least one **experience** bullet, not only in projects. A recruiter will ask "where did you use this professionally?".
- If it appears only in projects: ask whether they used it at work. If yes, add a bullet with where and on what. If no, it must not lead the resume, and form answers about "years of X" must not count project time as job time.

## 3. Official titles stay; the work explains them
- Never change a title from the user's offer or relieving letters. Background checks compare them.
- When the actual work differed from the title, keep the title and add the scope in brackets, for example "Flutter Developer (Backend: Node.js / Express)", only after the user confirms it describes their work. The bullets carry the rest.

## 4. Claims that raise doubt
- **Unprovable negatives**: "zero incidents", "no unauthorised access", "no downtime". Absence proves nothing; replace them with what was built or measured, or drop them.
- **Leadership that sounds smaller than it was**: phrasing like "led 6 engineers across 3 sprints" reads as six weeks. State team size, the user's role in it (for example "selected and led") and what was delivered.
- **Raw counts as the headline result**: "155 tables" or "120 APIs" can read as size, not value. Lead with who used it and what it achieved (users, clients, transactions, uptime, delivery date); keep the count as supporting detail.
- **Too much too early**: a lot of ownership and leadership in the first two years is believable only with specifics. Ask for team size, who decided what, and outcomes.

## 5. Results where they matter most
- The **most recent role** needs at least one real outcome: users, clients, scale, money, time saved or delivery. Warn if older roles have numbers and the latest has none; ask the user for ballpark figures they can defend in an interview.
- Client names under NDA stay out; anonymous numbers ("49 corporate clients") are usually fine. Ask if unsure.

## 6. Gaps and short stints
- Find every gap over two months between roles and since the last role. For each, ask the user for a one-line explanation and save it in `answers-bank.md`.
- If they built things during a gap, offer an honest entry such as "Independent Product Development (Mon YYYY – Present)" listing real, checkable work (live links, repos). It needs the user's yes.
- Stints under a year: keep a one-line reason for each in `answers-bank.md` for interviews; do not hide them.

## 7. A focused skills list
- About 12 to 18 items in a few groups (for example Backend, Frontend & Mobile, Data, Cloud & Tools, Security, AI).
- Library-level details (state-management packages, routers, a specific vector database) belong in project or bullet text, not the skills list.
- Vendor-specific terms only when used on that vendor: PL/SQL means Oracle. If the user wrote stored procedures in MySQL or PostgreSQL, say "stored procedures".
- Separate practices from tools, or label the group so it holds both.

## 8. Baseline skills for the role
- For backend and full-stack roles, recruiters expect Docker or containers, CI/CD, at least one cloud platform and automated testing. During onboarding ask directly what the user has used at work or in projects (which CI tool, which cloud services, which test framework) and record only that, with the specific names.
- If they have not used one, it is a real gap: report it, never add it.

## 9. Achievements and projects
- Prefer recent achievements. Drop low-signal items such as generic online-course certificates.
- A hackathon or competition is an achievement only if the user placed, won or was shortlisted. Taking part goes in the project's text.
- Keep the three or four projects most relevant to the target roles, each with a live link, repo or metric.
- Projects built on someone else's code must say so ("extending", "contributing to"). Interviewers check repo history.

## 10. Contact line
- Name the cities the user will move to ("Open to remote; relocating to Pune / Bengaluru / Hyderabad") instead of a generic "open to relocation". Recruiters filter by location. Only list cities the user confirms.
- The line lives once in `profile.json` as `location.line`; the contact line, form answers and portal profiles all use it word for word.

## 11. Layout and readability
- One page, body text at least 9.4 pt where possible. If the build has to go below that, drop the lowest-value bullet or project instead and tell the user.
- A parser only reads text: check that the extracted text (resume-build.md, check 2) reads in a sensible order and that nothing important sits in the header alone.

## After the review
List the findings in priority order (identity first, then claims, then results, then the rest). For each one say what you need from the user. Once they answer, update `profile.json` (show the before and after of every changed line and get their approval), keep a dated backup of the old profile, then rebuild the default resume and re-run this checklist.
