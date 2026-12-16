# Hiring-manager pass

Run this on every tailored resume after the build checks in `resume-build.md` pass and before the user sees it. The build checks prove nothing was invented. This pass asks whether the person hiring for this exact role would call the user. Read the rendered PDF and the JD side by side, as that person would, in about ten seconds first and then line by line.

## 1. Does the top third answer this JD at a glance?
The top third is the name, headline, contact line, summary and the first two bullets of the most recent role.
- The headline's role matches the JD's role (backend for a backend posting, and so on). If it does not, the user is applying across roles: say so.
- At least three of the JD's must-haves that the profile has are visible, in bold, in the top third. If they sit lower, change `skill_order` and `bullet_order` and rebuild.
- The experience the summary states fits the JD's band honestly.
- The location line answers "can this person work where we need them?" for this role.

## 2. Is every claim specific and true?
- Each bullet in the top half says what was built, for whom or at what scale, and the result. Flag vague lines ("worked on", "involved in", "responsible for") and suggest a stronger line, using only facts already in `profile.json`.
- Flag anything a hiring manager would doubt: unprovable negatives, a big claim early in a career with no team size or outcome, a headline skill that appears only in projects. The fix is a question to the user, never a new fact.

## 3. What will they ask in the interview?
For each line that invites a hard question (a short stint, a gap, a title that differs from the work, a skill used only briefly), check that `answers-bank.md` has a one-line answer. If not, list it for the user so they are not caught out.

## 4. Consistency check
Hiring managers compare the resume with LinkedIn, the portal profile and the form answers. Compare each item below with `profile.json`; any difference fails this pass until fixed.
| Item | Must equal |
|---|---|
| Headline | starts with `primary_role` (a tailored headline may add emphasis after it, never replace it) |
| Job titles, employers, dates | the profile exactly (official letters) |
| Location line on the resume | `location.line` exactly |
| Years of experience in the summary | `experience_years` |
| Availability or notice period | `availability` |
| Form answers for current title, total years, current city, relocation, notice period | the same fields above, and `answers-bank.md` |
| Profile on the portal being used (LinkedIn Easy Apply, Naukri and other portals that send their own profile) | the matching row in `references/profiles.md`; if the headline or titles differ, tell the user the exact text to change before applying |

Fix resume differences in the job config and rebuild. Never change the portal profile or the user's master files yourself; hand the user the exact text.

## 5. Verdict
End with one line: **Would call: yes / maybe / no**, and the one reason. On "no", say so before the user spends time approving, and suggest skipping or what single change (from their real facts) would move it to "maybe".

Report this pass in five short lines at most, in the build report: top third, claims, interview questions, consistency, verdict.
