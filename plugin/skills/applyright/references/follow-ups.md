# Follow-ups: keep applications from going quiet

Run this when the user asks "what should I follow up on", at the start of each applying session, and before the results review in `fit-score.md`. It reads `references/applied-log.md` and `references/contacts.md`. If ApplyTrail is connected (`applytrail.json`), its Follow-ups inbox already tracks due dates from email and portal updates: use that list instead of recomputing it here, and draft the notes as below.

Every message is a draft. Nothing is sent without the user's approval of the exact text and recipient, and Claude never sends on LinkedIn.

## 1. Cadence
| Where the application stands | When a follow-up is due | Then |
|---|---|---|
| Applied, no reply | 10 days after applying | A second one 7 days later; after two with no answer, mark it `cold` and stop |
| Assessment submitted | 5 days after submitting | One more after 5 days |
| Interview done | Thank-you within 24 hours; a status check 5 days after the interview, or a day after the date they gave | A second check a week later |
| Offer or a date promised by them | The day after the promised date | |
| Rejected, withdrawn, closed | None | Optionally a short thank-you that keeps the door open |

Days are calendar days in the user's timezone. The date in the applied log is the applied date; a later reply resets the clock.

## 2. Who gets it
- A named person tied to this application: the recruiter who wrote, the interviewer, the poster on Cutshort or LinkedIn, an address in the posting. Use their address only as it appears in the user's own mail or the posting; never guess one.
- No person (a portal application with no contact): a follow-up has nowhere to go. Offer an outreach note to the recruiter or hiring manager instead (`references/outreach.md`); that is the follow-up.
- Through a recruiter or hiring platform: write to the recruiter, not the client.

## 3. What it says
Three or four sentences, under about 120 words, with a subject line for email:
1. The role, the company and when the user applied (or interviewed).
2. One concrete point that fits this role, from `profile.json` (a number, a shipped product); after an interview, something specific from the conversation the user told you.
3. A simple ask with availability ("Is the role still open, and is there anything else you need from me?").
Never "just checking in", "just following up", "touching base" or "circling back". No pressure, no complaint about the wait. Title, years and location exactly as in `profile.json`.

## 4. Show the list, then record
Show one line per application that is due, most urgent first: `<Company> · <role> · <status> · <days since> · <due: first / second / thank-you> · <to whom or "no contact: outreach instead">`, then the drafts. After the user confirms a follow-up was sent, append `fu <date>` to that application's applied-log line (or `cold <date>` after the second). When a reply arrives, update the status column, so the results review counts it.
