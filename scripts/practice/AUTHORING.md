# Authoring original practice sets

You are adding an **original practice set** to SubjectZone, an offline study app for
Sindh Board classes IX–XII. The app already contains the printed exercises and
model answers for every subject. Practice questions are *new* items that test the
same syllabus from fresh angles.

## Files

- Context digest: `scripts/practice/context/<subjectId>.json` — chapter list,
  section names, counts, and up to four sample items per chapter.
- Authoritative content: the subject's `public/data/<file>.json` (path supplied
  with the task). Read the relevant chapters here, not just the digest samples.
- Output: `scripts/practice/parts/<subjectId>.json` — create only this file.

Never edit `subjects.json`, the data adapter, the validator, or any other file.

## Volume and spread

- Exactly **8 MCQs** and exactly **8 short-answer items** (16 total), unless the
  task says otherwise.
- Use at least **6 different chapters** and **no more than 2 items per chapter**
  (for subjects with fewer than 8 chapters, up to 4 per chapter is allowed).
- `chapterNumber` must be the numeric chapter/lesson number shown in the digest.
- Prefer chapters that actually contain solved material. If a chapter is empty,
  skip it.

## Grounding and originality

- Every fact in a question, option, answer and explanation must be supported by
  the subject's own data file. Read the source chapter before writing.
- **Do not copy, reword, or closely paraphrase an existing question.** The
  validator rejects near-duplicates (token similarity ≥ 0.80). Use new angles:
  application to a situation, comparison of two ideas, cause and effect,
  prediction, interpretation of a result, or a numerical variant with new values.
- Do not invent quotations, dates, names, page numbers or statistics that are not
  in the file. If the book does not state it, do not ask it.
- For numerical subjects, solve the problem yourself (use node/python if useful),
  show the working in `answer`, and keep units and significant figures consistent.
  At least 2 items per maths/physics/chemistry set should be numerical.

## Item rules

MCQ:
- Exactly 4 options, one clearly correct, the rest plausible but wrong.
- `correctAnswer` is a string of the form `"(b) Full text of the correct option"`.
  The letter must match the position (a = first, b = second, c = third, d = fourth)
  and the text must match that option exactly.
- Distractors should reflect common misconceptions, not joke answers.

Short answer (`type: "sq"`):
- `answer` is 2–6 sentences, self-contained and explanatory — never a single word.
- `explanation` is 1–2 sentences on what the item tests or a common mistake.

All items need a non-empty `explanation`.

## Language

Match the language of the source subject file:
- Urdu subjects → Urdu (native script) for every field.
- Sindhi subjects → Sindhi (native script) for every field.
- All other subjects → English.
- `correctAnswer` always uses the ASCII letters `(a)`–`(d)`, even when the option
  text is Urdu or Sindhi.
- Plain text only: no HTML, no markdown, no LaTeX. Use `^`, `/`, `sqrt()`, `×`,
  `→` and similar plain symbols.

## Exact JSON shape

```json
{
  "subjectId": "biology_ix",
  "title": "Practice Questions — Original",
  "items": [
    {
      "chapterNumber": 1,
      "type": "mcq",
      "question": "...",
      "options": ["...", "...", "...", "..."],
      "correctAnswer": "(b) ...",
      "answer": "...",
      "explanation": "..."
    },
    {
      "chapterNumber": 2,
      "type": "sq",
      "question": "...",
      "answer": "...",
      "explanation": "..."
    }
  ]
}
```

## Validate before finishing

Run:

```
node scripts/practice/validate_practice.mjs scripts/practice/parts/<subjectId>.json
```

Fix every ERROR and every avoidable WARNING, rerunning until the file reports
`0 error(s)`. Then report, in under 150 words: item counts, chapters covered, and
the final validator line.
