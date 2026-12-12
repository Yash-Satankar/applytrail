# ApplyTrail sync (optional)

[ApplyTrail](https://github.com/Yash-Satankar/applytrail) is an open-source job tracker. When the user has connected it, Applyright logs each approved submission there, so the tracker holds the exact resume version, the answers and the JD, and later status emails update that same record.

Only run this when `applytrail.json` exists in the working folder. It is never required: if it is missing or a request fails, the application flow carries on and the local `references/applied-log.md` stays the record.

## Setup (once)
1. In ApplyTrail: **Settings → Applyright → Connect Applyright**. It shows the ApplyTrail URL and a token once.
2. Save both into `applytrail.json` in the working folder (template: `<skill folder>/templates/applytrail.template.json`). Confirm `applytrail.json` is git-ignored.
3. The token can only log applications; it cannot read the tracker. The user can revoke it in the same place.

Never print the token in chat, logs or files other than `applytrail.json`. Read it from the file inside the code that sends the request.

## When to send
- Right after each **submitted** application (step 8 of SKILL.md), with `"status": "applied"`.
- Optionally, for a job the user approved but will submit themselves later, with `"status": "saved"`.
- Not for skipped jobs.

## Request
`POST {url}/api/integrations/applyright/applications`
Headers: `Authorization: Bearer {token}`, `Content-Type: application/json`

```json
{
  "companyName": "Acme",
  "roleTitle": "Backend Engineer (Node.js)",
  "jobUrl": "https://jobs.lever.co/acme/...",
  "sourceDetail": "Lever",
  "location": "Hyderabad",
  "workMode": "hybrid",
  "status": "applied",
  "appliedOn": "2026-12-12",
  "jd": "full JD text kept in step 1",
  "answers": [{ "question": "Notice period", "answer": "Immediate" }],
  "resume": {
    "fileName": "out/Name_Acme.pdf -> just the file name",
    "label": "acme backend v1",
    "text": "text extracted from the final PDF (the parser view from resume-build.md)",
    "keywordsMatched": ["Node.js", "PostgreSQL"],
    "keywordGaps": ["Kafka"]
  }
}
```

Field rules:
- `companyName`, `roleTitle` required. `jobUrl`: the company's own apply link from step 1b when there is one.
- `workMode`: one of `onsite`, `hybrid`, `remote`, `unknown`. `source` (optional): `linkedin`, `naukri`, `greenhouse`, `lever`, `workday`, `company_portal`, `referral`, `email`, `other`; omit it to let ApplyTrail infer from the link.
- `appliedOn`: `YYYY-MM-DD` in the user's local date.
- `answers`: exactly what was entered on the form (from the answers bank or what the user confirmed). Drop `answers` if `send_answers` is false.
- `resume.text`: the extracted text of the PDF actually uploaded. Drop it if `send_resume_text` is false (file name and keywords still go). Drop `jd` if `send_jd` is false.
- `keywordsMatched` / `keywordGaps`: from the job config's keyword coverage report.

## How to send
Use whatever the session has: code execution (Python `urllib.request` or `fetch`), or `curl` in a shell. Read `applytrail.json` inside that code so the token never appears in the conversation. Timeout about 20 s, one retry on a network error.

## Responses
- `201` new record or `200` existing record reused (`matched`: `exact` same link, `likely` a job saved earlier). `resumeLogged: false` means this exact resume version was already logged. Tell the user one line: "Logged in ApplyTrail (new)" or "(updated existing)".
- `400`: fix the payload (usually a bad `workMode`, date or URL) and resend once.
- `401`/`403`: the token is wrong or revoked. Tell the user to reconnect in ApplyTrail → Settings → Applyright; do not retry.
- Network error or `5xx`, or the session cannot reach the server (some sandboxes block outside hosts): append the JSON body as one line to `out/applytrail-pending.jsonl` and tell the user. At the start of the next run, if that file exists and the server is reachable, send each line, and remove the ones that succeed. Resending is safe: the same job link updates the same record.

## Logging
Add `| applytrail: new`, `| applytrail: updated` or `| applytrail: pending` to that job's line in `references/applied-log.md`.
