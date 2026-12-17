# Fit score: decide where to spend effort

Run this on every role before tailoring, whether it came from a search or the user pasted one link. It needs only the JD text, `references/preferences.md`, `references/targets.md` and the skills and years in `profile.json`. Do not build a resume, rewrite bullets or open the application form for a role that has not passed this step. That keeps a skipped role cheap.

The score orders effort. It is not a probability. The rough shortlist chance the user sees comes from the tier in `targets.md`, and the score decides how much work the role gets.

## 1. Hard stops (skip, no score)
Skip and log the reason when any of these is true:
- It breaks a hard skip in `preferences.md` (domain, shift hours, work mode, company type).
- Minimum years asked is more than about one year above the user's band, unless `preferences.md` says stretch roles are welcome.
- A must-have is a primary stack the user has not used at work (for example "strong Java and Spring Boot" for a Node.js developer). One missing tool among several is a gap, not a stop.
- "Remote" that is really on-site or hybrid outside the user's cities, or a location the user has ruled out.
- A posted pay ceiling under the user's floor in `preferences.md`.
- The posting no longer loads on the employer's own page, or the duplicate check already caught it.

## 2. Score (0-100)
| Factor | Points | How |
|---|---|---|
| Company tier | 0-30 | From `targets.md`: tier 1 = 30, 2 = 24, 3 = 18, 4 = 12, 5 = 6, deprioritised = 0. Unknown type: 12, and say which tier you guessed and why. |
| Must-have stack | 0-30 | 30 × (must-haves found in `profile.json`) / (all must-haves). Use the alias rules in `resume-build.md`. A tool used only in projects counts half. |
| Years | 0-15 | Within the band: 15. Up to one year over: 8. Over that (stretch allowed): 3. |
| Nice-to-haves | 0-10 | 10 × share of nice-to-haves found in the profile. None listed: 5. |
| Location and mode | 0-10 | Remote in the user's country or in their base city: 10. In a city they will relocate to: 7. Anything else they accept: 3. |
| Channel and freshness | 0-5 | Employer's own ATS or careers page, or a named poster, and posted in the last 14 days: 5. Older, or via a hiring platform or aggregator: 2. |
| Screening penalties | 0 to -20 | -10 for each "minus" signal in `targets.md` that this posting visibly screens for (for example "tier-1 college", "product-company background only", "no career gaps"). |

## 3. Bands and effort
- **70 and above, high:** full tailoring. Propose bullet rewrites, run the hiring-manager pass, and suggest a referral or a message to the poster if `targets.md` names someone.
- **50-69, medium:** tailor by reordering skills, bullets and projects only. Propose rewrites only if the user asks. Same checks.
- **35-49, stretch:** only when stretch roles are welcome; label it "stretch" to the user and keep tailoring light.
- **Under 35:** skip and log the score and the main reason.

When the user gives a batch, score every role first, show them ranked in one list, then tailor the approved ones in score order.

## 4. Show it in one line
`<Company> · <role> · tier <n> · <score> (<band>) · fits: <one reason> · main gap: <one gap or none>`

Record the same in the job config's `fit` block and in the applied-log line, so the results review in `targets.md` can compare tiers.

## 5. Learn from results
About every 20 applications, or when the user asks why nothing is moving, read `references/applied-log.md` (and ApplyTrail statuses if connected). Count applications, replies and interviews per tier and per band in the "Results by tier" table in `targets.md`. If a tier has 10 or more applications and no replies, tell the user and suggest moving effort to the tiers that reply. Change tiers or weights in `targets.md` only with the user's yes.

Count the same by **channel** (the portal column: a company's own ATS, Indeed, LinkedIn Easy Apply, Naukri, email, referral, outreach-backed). ApplyTrail shows this as "Where replies come from" when connected. Compare channels only once each has 5 or more applications. Report what happened, not why: a channel that replies less may screen harder or may just carry roles that fit less. When one channel holds most applications and replies far less than the others, suggest sending those companies' roles through a referral or an outreach note instead. Also count replies for applications that had an outreach note against those that did not; if notes clearly help, say so and suggest one for every high-band role.
