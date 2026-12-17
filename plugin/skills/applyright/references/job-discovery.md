# Finding and ranking jobs

Use this when the user asks you to find roles ("apply to more jobs in Pune", "look for remote roles") rather than handing you a single posting. The aim is a short list of live, well-matched roles, not volume.

## 1. Know where to aim
Read `references/targets.md` in the working folder (template in `templates/targets.template.md`). It holds:
- **Company-type tiers**: which kinds of employer read the resume (startups, AI-first companies, product agencies, remote-first teams) and which mostly run keyword or brand filters (large IT services, bank GCCs, Java-first consultancies). Work the top tiers first.
- **Named target companies** with their careers page, fit and the gaps to close.
- **Deprioritised types** with the reason (for example "Java/Spring hard filter").
If the file does not exist, draft it with the user during onboarding from their preferences, profile and anything they share (a friend's or recruiter's analysis is a good source). Revisit it when results change: many applications and no interviews in a tier means move effort elsewhere.

## 2. Discover live roles cheaply
Prefer the employers' own applicant-tracking systems over job boards. They are current, complete and need no login. Their public job-board JSON endpoints can be read in the browser:
- **Greenhouse**: `https://boards-api.greenhouse.io/v1/boards/<board>/jobs` (one job: `/jobs/<id>`; the `content` field is HTML-escaped). Cross-origin requests may be blocked: open any boards-api URL in a tab first, then fetch the other boards from that same origin.
- **Lever**: `https://api.lever.co/v0/postings/<company>?mode=json` (one job: `/<id>`).
- **Ashby**: `https://api.ashbyhq.com/posting-api/job-board/<org>?includeCompensation=true` (the response includes the description and often the pay band).
Probe many board names in one script, keep the ones that return jobs, and filter by location (the user's cities, "remote" plus their country), title (their roles) and seniority (drop staff, principal, lead, manager, director, and "senior" when it means more years than their band). Then read the full description of each survivor and pull out the years asked, the must-have stack and the work mode.

Platforms, best return first for most mid-level developers (adjust in `targets.md`):
- **Startup platforms where founders read profiles**: Wellfound (filter to actively hiring and fast responders), Cutshort (prefer roles with a named poster, then message them), YC Work at a Startup (filter by stack and remote in the user's country).
- **Recruiter-matched platforms** (Weekday, Instahyre, Hirist and similar): recruiters source from the profile, so keeping it current matters more than applying.
- **LinkedIn**: hiring posts and referrals; message engineers at target companies, not only recruiters.
- **Mass boards** (Naukri, Indeed): best for services firms and local roles; refresh the profile every few days.
- **Careers pages of named target companies**: check on a fixed rhythm (for example weekly).

Other sources:
- **Company careers sites** with a JSON search API (many have one behind the page; look at the page's network requests). Page through with different sort orders if a single sort caps the results.
- **Job boards** (LinkedIn, Naukri, Indeed and others): good for local and small companies. Treat every listing as possibly stale or reposted ("aggregated from external source"); confirm on the employer's own page before tailoring.
- A board or browser that cannot open a site: say so and use another route. Do not keep retrying.

## 2b. Only show what is new
Keep `references/seen-postings.md` in the working folder: one line per posting already looked at (date first seen | company | title | canonical link or ATS job id | decision: applied / skipped (reason) / later). Before scoring, drop every posting already listed, so a repeat search shows only new roles and nothing is re-read or re-scored. Add each new posting once it has a decision. A posting with the same company and title but a new id after a recent skip is a repost: list it, but keep the earlier decision unless the JD changed.

## 2c. Search under every title the user's work fits
The same job is posted under many names. From `profile.json`, propose titles the user is not searching for yet, each marked **lateral** (same work, another name: for a Node.js backend developer, "Backend Engineer", "Software Engineer, Backend", "API Developer", "Node.js Engineer"), **stretch** (one level up; say what a hiring manager would probe) or **pivot** (an adjacent role the profile already shows evidence for, such as "Full Stack Engineer (Node/React)"). Each needs a line from the profile as evidence. Add them to the roles in `references/preferences.md` only with the user's yes, and remove titles that keep producing hard stops.

## 2d. Signs a posting may not be real or current
Note these as observations, not verdicts, in the fit line: posted more than 30 days ago; the same title reposted every few weeks; no named team, poster or pay on a board that usually shows them; the apply link leads to a different company or a generic form; "urgent" roles that ask for personal documents up front. Two or more signs: tell the user before spending tailoring effort. Never treat a role as fake only because it is old.

## 3. Score each role before tailoring
Read each survivor's full description, then score it with `references/fit-score.md` (hard stops, then a 0-100 score by tier, stack, years, location and channel). Present the list ranked by score, one line each in that file's format. Tailor and apply only to what the user approves, or to the high band if they asked you to go ahead, in score order.

## 4. Keep the targets file current
After each session, add every posting looked at to `seen-postings.md`, add companies that fit to `targets.md`, mark ones applied to (with the date) and ones to skip (with the reason), so the next search does not redo the same work. Keep the "Results by tier" table current (see `fit-score.md`, section 5). Record recurring gaps (for example NestJS or MongoDB showing up in many postings) and tell the user: they are the best candidates for a small real project.
