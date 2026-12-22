# Building and verifying the tailored resume

This replaces a build script. Claude does these steps itself with the tools available in the session (code execution, or a browser's print-to-PDF), so no code ships with the plugin. Work from `profile.json` and the job config in the user's working folder. Do every check; never skip one because the result "looks right".

## 1. Match keywords
For each term in the job config's `keywords`:
- Use the profile's own wording when the term is an alias (node, nodejs -> Node.js; postgres -> PostgreSQL; REST -> REST APIs, and so on). The profile's `aliases` object adds user-specific aliases.
- If the term (or its canonical form) appears anywhere in `profile.json`, it is **matched** and may be shown in bold.
- If it does not appear anywhere in the profile, it is a **gap**. Never add it, never bold it, report it to the user.
- Report coverage as matched / (matched + gaps).

## 2. Assemble the content
- Headline and summary: the profile's, or the job config's wording (see check 6).
- Skills: rows in `skill_order`; within a row, matched skills first.
- Experience: every profile entry, bullets in `bullet_order` (indexes into the profile bullets). Use `bullet_rewrites` only for the indexes given, and only if approved (check 7).
- Projects: ids in `projects`, with `project_rewrites` text if present and approved.
- Achievements and education exactly as in the profile. Titles, employers, dates, grades are never changed.

## 3. Render
Single-column, ATS-safe HTML printed to PDF (headless Chrome or Edge `--print-to-pdf`, or any HTML-to-PDF tool in the session):
- A4, margins about 0.45 in top/bottom and 0.55 in sides, Arial or Liberation Sans, plain text only (no tables, columns, icons, images or text boxes).
- Name centred (about 19 pt), headline bold under it, contact lines (from `contact`, which carries `location.line` word for word), then sections in this order: Summary, Skills, Experience, Projects (if any), Achievements (if any), Education.
- A thin horizontal divider line under every section heading, running the full text width: a CSS rule such as `border-bottom: 0.6pt solid #444` on the heading, or an `<hr>`. It is drawn, not typed, so never build it from underscores, dashes or box characters, and never put it in a table or image. Keep it tight (about 1 pt above the line, 2 pt below) so it costs little space.
- Matched keywords in **bold only**: no highlight colour, no underline. Match whole words, case-insensitively for terms longer than 3 characters and case-sensitively for short ones, and never nest or double-bold.
- Start at 10 pt body text. If it runs past one page, reduce by 0.2 pt at a time down to 9.4 pt. If it still does not fit, drop the lowest-value project or bullet from the job config and tell the user. Go below 9.4 pt (never below 8.6 pt) only if the user asks for it.
- Name the file `<Name>_Resume_<Company>.pdf` in the working folder's `out/`, using only letters, digits and underscores.

## 4. Verify (all must pass)
1. **One page.** Count the pages of the PDF.
2. **Parser view.** Extract the PDF's text (for example with a PDF text library). Confirm sections appear in the order above on their own lines, and that the divider lines left no text behind (no runs of `_`, `-`, `─` or `|`).
3. **Contact.** The `contact_check` email and phone fragment appear in the extracted text.
4. **Vocabulary.** Every word in the headline, summary and every rewrite exists somewhere in `profile.json` (ignore case and trailing punctuation). Any unknown word fails the build: it means a fact or tool was invented. Fix the wording, do not add the word to the profile.
5. **Numbers.** Every number in the extracted text (counts, percentages, years, amounts) exists in `profile.json`. A new number fails the build.
6. **Facts untouched.** Titles, employers, dates, education and grades match the profile exactly.
7. **Rewrites approved.** If the job config contains any `bullet_rewrites` or `project_rewrites`, show the user each original next to its new line. Only when they approve, set `"rewrites_approved": true`. Until then the build is not a PASS and nothing is applied with it.
8. **Canonical identity.** The headline starts with `primary_role`; the extracted text contains `location.line` exactly (when the profile has one); any years of experience stated equal `experience_years`. A mismatch fails the build.

## 4b. Quality warnings (do not block the build; report them)
From `resume-review.md`, flag in the report:
- a tool in the headline or summary that appears in no experience bullet (only in projects);
- the most recent role with no number in any of its bullets while an older role has one;
- unprovable negatives in bullets ("zero …", "no unauthorised …", "no downtime");
- a skills row longer than about 8 items, or a vendor-specific term (such as PL/SQL) the profile does not tie to that vendor;
- a project marked in the profile as built on someone else's code whose text does not say so.

## 4c. Visual check (after the ATS checks pass)
The checks above prove the PDF is true and machine-readable. This one makes sure it looks good to the person who opens it.

1. **Render the page as an image**: PNG at about 110 dpi (for example `pdftoppm -r 110 -png`, PyMuPDF, or a headless-browser screenshot of the HTML at A4 size). Save it next to the PDF as `out/previews/<same name>.png`.
2. **Look at the image yourself** (open it as an image, not as extracted text) and check each point:
   - **Margins:** even on the left and right; nothing runs into or past the right edge; no line, date or URL is clipped.
   - **Alignment:** each job title and its dates sit on one line, dates flush right and lined up down the page, and titles start at the same left edge as the headings and body text; bullets and their wrapped lines share one indent.
   - **Dividers:** every section heading has its thin full-width line, all the same weight, none missing or doubled.
   - **Spacing:** the same gap above every section; no cramped block next to an airy one; no heading left alone at the bottom of the page.
   - **Fill:** the page looks full but not crammed. A blank band of more than about a fifth of the page at the bottom means the font or spacing can go back up (never above 10 pt); text pressed against the bottom margin means it is too tight.
   - **Readability:** body text no smaller than 9.4 pt; bold used only on matched keywords and titles, so it reads as emphasis and not as a wall; no single word stranded on its own line at the end of a bullet when a small rewording within the rules would fix it.
   - **Header:** name, headline and contact lines centred; a contact line too long for one line breaks between items into two even lines, never leaving a `·` separator at a line end or splitting an email or URL.
3. **Fix and rebuild** anything that looks wrong, using only layout changes (spacing, font size within the limits, bullet order from the job config) or wording that still passes every check in step 4. Then run step 4 again and look at the new image. Stop after two rounds and report what still looks off.
4. Note in the report that the visual check passed, or what it flagged, and offer the preview image to the user.

## 5. Report to the user
Give: PASS or FAIL with the reason, page count and font size, the visual check result, quality warnings, keywords matched, gaps not claimed, coverage, the rewritten lines (original vs new), and the PDF. Then run `hiring-manager-pass.md` and add its five lines. Attach the preview image from step 4c.
