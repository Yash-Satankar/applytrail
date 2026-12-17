# Outreach: get a person to read the application

An application puts the user in a queue. A short, specific note to the right person gets it read. Run this after a submit in the high band (and medium on request), for any role the user marks as a favourite, and before an interview.

Everything here is a draft. Claude never sends a connection request, message or email itself unless the user approves that exact text and recipient, and never on LinkedIn (sending there is always the user's).

## 1. Check for a warm contact first
Read `references/contacts.md` in the working folder (template in `templates/contacts.template.md`). If someone at this company is already listed (an earlier interviewer, a recruiter who wrote before, a former colleague), offer that person first and say why. A real earlier conversation beats any cold search. A shared employer alone is not a relationship.

## 2. Find one person (cold)
Search the web for one person, in this order, and stop at the first you can confirm from a public page (the company's site, a LinkedIn profile seen in results, a conference talk, a blog):
1. **Hiring manager** of the team (engineering manager or tech lead for the stack in the JD).
2. **The recruiter** named on the posting or who posts this company's roles.
3. **A peer**: an engineer on the same team or stack.
4. **The interviewer**, when an interview is already scheduled.
At most three searches. Never guess a name, an email address or a title. If nobody can be confirmed, say so and give the user the search to run themselves (for example "engineering manager <company> Node.js" on LinkedIn).

On hiring platforms and recruiters posting "for a client", write to the recruiter named on the post; the client is unknown.

## 3. Draft the note
Read `profile.json` for facts and the job's `jobs/<company>.json` for what the JD stresses. Three sentences, adjusted to who it is for. Every fact comes from the profile; nothing is invented or inflated.

- **Hiring manager:** (1) one specific thing their team is doing, from the JD or a public post; (2) the user's closest proof, with a number from the profile; (3) a question about the work, not a request for a job ("Curious how your team is handling X").
- **Recruiter:** (1) the role and that the user applied; (2) the screening facts they check first: years, stack, location line, availability, all exactly as in `profile.json`; (3) "Happy to share anything that helps the screen."
- **Peer:** (1) something real of theirs (a talk, a repo, a post); (2) related work of the user's; (3) a question. Do not ask a peer for a job or a referral in the first note.
- **Earlier contact (warm):** (1) name the real earlier contact and when; (2) one line on why this role fits; (3) ask directly whether they would refer or pass the resume on.
- **Interviewer:** (1) something specific from their work; (2) a light link to the user's; (3) "Looking forward to talking on <day>."

Rules:
- LinkedIn connection notes: 200 characters on a free account, 300 on Premium or Sales Navigator. Ask the user's tier once and store it in `references/preferences.md` (`linkedin_note_limit`). Count characters and trim to the limit.
- An InMail or email can be longer: up to about 80 words, with a subject line for email.
- No "I'm passionate about", "just reaching out", "hope you're doing well" or similar filler. No phone number in a first note.
- Use the canonical identity: the title and headline from `profile.json`, never a variant.
- Write in the user's voice if a writing-style note exists; otherwise plain and direct.

## 4. Show, then record
Show the user: who the person is, why them, where the name was found (link), and the note with its character count. Offer one shorter version if it is close to the limit.

After the user says they sent it (or approves an email that Claude then sends), add or update a line in `references/contacts.md` (only with their yes): name, company, role, type, where found, date contacted, the application it relates to, and what happened. Mark the applied-log line with `outreach <date>`.

## 5. Follow up once
If there is no reply after about 5 working days, one short follow-up is fine (a new detail, not "bumping this"). After that, leave it; see `references/follow-ups.md` for the application itself.
