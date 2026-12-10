/**
 * Validate original practice sets.
 *
 *   node scripts/practice/validate_practice.mjs            # public/data/practice
 *   node scripts/practice/validate_practice.mjs --parts    # scripts/practice/parts
 *   node scripts/practice/validate_practice.mjs path.json  # specific file(s)
 *
 * Checks schema, MCQ keys, chapter targets, and near-duplicates against the
 * subject's existing solved questions.
 */
import fs from 'node:fs';
import path from 'node:path';
import { normalizeSubjectData } from '../../src/js/data-adapter.js';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SUBJECTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/subjects.json'), 'utf8'));
const byId = new Map();
for (const grade of Object.keys(SUBJECTS.subjects || {})) {
  for (const subj of SUBJECTS.subjects[grade]) byId.set(subj.id, subj);
}

const args = process.argv.slice(2);
const useParts = args.includes('--parts');
const explicit = args.filter((a) => !a.startsWith('--'));
let files;
if (explicit.length) {
  files = explicit.map((f) => path.resolve(f));
} else {
  const dir = path.join(ROOT, useParts ? 'scripts/practice/parts' : 'public/data/practice');
  files = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, f))
    : [];
}

const normalizeText = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\u064B-\u0652\u0670]/g, '') // Arabic diacritics
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tokens = (s) => new Set(normalizeText(s).split(' ').filter((w) => w.length > 2));

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const t of a) if (b.has(t)) inter += 1;
  return inter / (a.size + b.size - inter);
}

const MAX_PER_CHAPTER = 4;
const MIN_MCQ = 6;
const MIN_SQ = 6;

let errorCount = 0;
let warnCount = 0;

for (const file of files) {
  const name = path.basename(file);
  const fail = (msg) => {
    errorCount += 1;
    console.error(`  ERROR ${msg}`);
  };
  const warn = (msg) => {
    warnCount += 1;
    console.warn(`  WARN  ${msg}`);
  };

  let practice;
  try {
    practice = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    console.error(`${name}: unreadable JSON — ${err.message}`);
    errorCount += 1;
    continue;
  }

  const subjectId = String(practice.subjectId || name.replace(/\.json$/, ''));
  const subj = byId.get(subjectId);
  console.log(`\n${subjectId} (${name})`);
  if (!subj) {
    fail(`unknown subjectId "${subjectId}"`);
    continue;
  }
  if (String(practice.subjectId) !== subjectId) fail('subjectId does not match filename');

  const dataPath = path.join(ROOT, 'public/data', path.basename(subj.dataFile));
  if (!fs.existsSync(dataPath)) {
    fail(`missing subject data ${subj.dataFile}`);
    continue;
  }
  const normalized = normalizeSubjectData(JSON.parse(fs.readFileSync(dataPath, 'utf8')));
  const chapterNumbers = new Set(normalized.chapters.map((c) => Number(c.number)));
  const existing = [];
  for (const ch of normalized.chapters) {
    for (const q of ch.questions || []) {
      if (!q.question) continue;
      existing.push({ q: q.question, tokens: tokens(q.question), chapter: ch.number });
    }
  }

  const items = Array.isArray(practice.items) ? practice.items : null;
  if (!items) {
    fail('items[] missing');
    continue;
  }
  if (!practice.title) warn('title missing (defaults to "Practice Questions — Original")');

  const perChapter = new Map();
  const seen = [];
  let mcqs = 0;
  let sqs = 0;

  items.forEach((item, i) => {
    const where = `items[${i}]`;
    const n = Number(item.chapterNumber);
    if (!chapterNumbers.has(n)) fail(`${where}: chapterNumber ${item.chapterNumber} does not exist`);
    perChapter.set(n, (perChapter.get(n) || 0) + 1);

    if (!item.question || String(item.question).trim().length < 12) fail(`${where}: question too short`);
    if (!item.answer || String(item.answer).trim().length < 20) fail(`${where}: answer missing/too short`);
    if (!item.explanation || String(item.explanation).trim().length < 15) {
      warn(`${where}: explanation missing/too short`);
    }

    const qTokens = tokens(item.question);
    for (const old of existing) {
      const sim = jaccard(qTokens, old.tokens);
      const norm = normalizeText(item.question);
      const oldNorm = normalizeText(old.q);
      const contained =
        oldNorm.length > 25 && norm.length > 25 && (norm.includes(oldNorm) || oldNorm.includes(norm));
      if (sim >= 0.8 || contained) {
        fail(
          `${where}: near-duplicate of existing ch${old.chapter} question (sim ${sim.toFixed(
            2
          )}): "${String(old.q).slice(0, 70)}…"`
        );
      }
    }
    for (const old of seen) {
      const sim = jaccard(qTokens, old.tokens);
      if (sim >= 0.8) fail(`${where}: duplicates ${old.where} in this set (sim ${sim.toFixed(2)})`);
      if (normalizeText(item.question) === normalizeText(old.q)) fail(`${where}: exact duplicate of ${old.where}`);
    }
    seen.push({ q: item.question, tokens: qTokens, where });

    if (item.type === 'mcq') {
      mcqs += 1;
      const opts = item.options;
      if (!Array.isArray(opts) || opts.length !== 4) {
        fail(`${where}: MCQ needs exactly 4 options`);
      } else {
        const texts = opts.map((o) => (typeof o === 'string' ? o : o.text));
        if (texts.some((t) => !t || !String(t).trim())) fail(`${where}: empty option`);
        if (new Set(texts.map(normalizeText)).size !== texts.length) fail(`${where}: duplicate options`);
        const m = String(item.correctAnswer || '').match(/^\s*\(([a-dA-D])\)/);
        if (!m) {
          fail(`${where}: correctAnswer must start with "(a)"–"(d)"`);
        } else {
          const idx = m[1].toLowerCase().charCodeAt(0) - 97;
          const chosen = texts[idx] || '';
          const cl = normalizeText(item.correctAnswer);
          if (chosen && !cl.includes(normalizeText(chosen))) {
            warn(`${where}: correctAnswer text does not match option (${m[1].toLowerCase()}) exactly`);
          }
        }
      }
    } else if (item.type === 'sq' || item.type === 'short' || item.type === 'descriptive') {
      sqs += 1;
      if (item.options) warn(`${where}: non-MCQ item has options`);
    } else {
      fail(`${where}: unsupported type "${item.type}" (use mcq or sq)`);
    }
  });

  const distinct = perChapter.size;
  if (mcqs < MIN_MCQ) fail(`only ${mcqs} MCQs (need ≥${MIN_MCQ})`);
  if (sqs < MIN_SQ) fail(`only ${sqs} short answers (need ≥${MIN_SQ})`);
  if (distinct < Math.min(5, chapterNumbers.size)) {
    fail(`items cover only ${distinct} chapters (need ≥${Math.min(5, chapterNumbers.size)})`);
  }
  for (const [ch, count] of perChapter) {
    if (count > MAX_PER_CHAPTER) fail(`chapter ${ch} has ${count} items (max ${MAX_PER_CHAPTER})`);
  }

  console.log(
    `  ${items.length} items · ${mcqs} MCQ · ${sqs} short · ${distinct}/${chapterNumbers.size} chapters`
  );
}

console.log(`\n${files.length} file(s) checked — ${errorCount} error(s), ${warnCount} warning(s)`);
process.exit(errorCount ? 1 : 0);
