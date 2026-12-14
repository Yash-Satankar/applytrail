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

## 3. Score each role before tailoring
Give each role a short fit note and a rough shortlist chance, using:
1. **Years**: the posting's minimum versus the user's experience. More than about one year over the band: skip unless the user wants stretch roles.
2. **Must-have stack**: count the must-haves present in `profile.json`. A hard filter the user lacks (for example "strong Java and Spring Boot" for a Node.js developer) usually means skip, or apply only as a labelled stretch.
3. **Company tier**: from `targets.md`. Higher for tiers that read resumes.
4. **Location and mode**: matches the user's cities and remote preference, including real on-site requirements and shift hours.
5. **Pay**: under the user's current or expected pay floor in their preferences means skip.
6. **Freshness**: posted or updated in the last few weeks; reject listings that no longer load.
Present the list ranked, with one line each: role, company, why it fits, the main gap, and the chance (high / medium / stretch). Tailor and apply only to what the user approves, or to the clear fits if they asked you to go ahead.

## 4. Keep the targets file current
After each session, add companies that fit to `targets.md`, mark ones applied to (with the date) and ones to skip (with the reason), so the next search does not redo the same work. Record recurring gaps (for example NestJS or MongoDB showing up in many postings) and tell the user: they are the best candidates for a small real project.
