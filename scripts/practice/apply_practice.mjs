/**
 * Validate drafted practice sets, publish them to public/data/practice, and
 * register them in public/data/subjects.json.
 *
 *   node scripts/practice/apply_practice.mjs            # all part files
 *   node scripts/practice/apply_practice.mjs english_xi # one subject
 *
 * Safe to re-run: totalChapters is recomputed from the subject data file plus
 * exactly one practice chapter.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { normalizeSubjectData } from '../../src/js/data-adapter.js';

const ROOT = path.resolve(import.meta.dirname, '../..');
const PARTS = path.join(ROOT, 'scripts/practice/parts');
const DEST = path.join(ROOT, 'public/data/practice');
const SUBJECTS_PATH = path.join(ROOT, 'public/data/subjects.json');
const VALIDATOR = path.join(ROOT, 'scripts/practice/validate_practice.mjs');

const filter = process.argv[2];
if (!fs.existsSync(PARTS)) {
  console.error('no scripts/practice/parts directory');
  process.exit(1);
}
fs.mkdirSync(DEST, { recursive: true });

const files = fs
  .readdirSync(PARTS)
  .filter((f) => f.endsWith('.json') && (!filter || f === `${filter}.json`))
  .sort();
if (!files.length) {
  console.log('nothing to apply');
  process.exit(0);
}

const subjects = JSON.parse(fs.readFileSync(SUBJECTS_PATH, 'utf8'));
const entries = [];
for (const grade of Object.keys(subjects.subjects || {})) {
  for (const subj of subjects.subjects[grade]) entries.push(subj);
}
const byId = new Map(entries.map((s) => [s.id, s]));

let applied = 0;
for (const f of files) {
  const src = path.join(PARTS, f);
  const id = f.replace(/\.json$/, '');
  const subj = byId.get(id);
  if (!subj) {
    console.error(`${id}: not found in subjects.json — skipped`);
    continue;
  }

  const check = spawnSync(process.execPath, [VALIDATOR, src], { stdio: 'inherit' });
  if (check.status !== 0) {
    console.error(`${id}: validation failed — not applied`);
    continue;
  }

  const practice = JSON.parse(fs.readFileSync(src, 'utf8'));
  practice.subjectId = id;
  practice.title = practice.title || 'Practice Questions — Original';

  // Canonical item order: MCQs first, then short answers.
  practice.items = [
    ...practice.items.filter((q) => q.type === 'mcq'),
    ...practice.items.filter((q) => q.type !== 'mcq'),
  ];

  const dest = path.join(DEST, `${id}.json`);
  fs.writeFileSync(dest, `${JSON.stringify(practice, null, 2)}\n`);

  const dataPath = path.join(ROOT, 'public/data', path.basename(subj.dataFile));
  const normalized = normalizeSubjectData(JSON.parse(fs.readFileSync(dataPath, 'utf8')));
  // Keep the printed book's chapter count even if some chapters have no solved
  // items in the data file. Re-runs subtract the practice chapter we added
  // earlier, so this stays idempotent.
  const existing = Number(subj.totalChapters) || 0;
  const baseChapters = Math.max(normalized.chapters.length, existing - (subj.practiceFile ? 1 : 0));

  subj.practiceFile = `/data/practice/${id}.json`;
  subj.totalChapters = baseChapters + 1;
  applied += 1;
  console.log(`${id}: published ${practice.items.length} items · chapters ${subj.totalChapters}`);
}

fs.writeFileSync(SUBJECTS_PATH, `${JSON.stringify(subjects, null, 2)}\n`);
console.log(`applied ${applied}/${files.length}`);
