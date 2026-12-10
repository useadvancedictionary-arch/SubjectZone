/**
 * Build compact per-subject context digests for the practice-set authors.
 *
 *   node scripts/practice/dump-context.mjs            # all subjects
 *   node scripts/practice/dump-context.mjs english_xi # one subject
 *
 * Output: scripts/practice/context/<subjectId>.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { normalizeSubjectData } from '../../src/js/data-adapter.js';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SUBJECTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/subjects.json'), 'utf8'));
const OUT_DIR = path.join(ROOT, 'scripts/practice/context');
fs.mkdirSync(OUT_DIR, { recursive: true });

const trim = (s, n = 700) => {
  if (!s) return '';
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

const filter = process.argv[2];

let done = 0;
for (const grade of Object.keys(SUBJECTS.subjects || {})) {
  for (const subj of SUBJECTS.subjects[grade]) {
    if (filter && subj.id !== filter) continue;
    const file = path.join(ROOT, 'public/data', path.basename(subj.dataFile));
    if (!fs.existsSync(file)) {
      console.warn('missing data file', file);
      continue;
    }
    const normalized = normalizeSubjectData(JSON.parse(fs.readFileSync(file, 'utf8')));
    const chapters = (normalized.chapters || []).map((ch) => {
      const sections = new Map();
      for (const q of ch.questions || []) {
        const key = q.sectionCode || q.section || 'misc';
        if (!sections.has(key)) {
          sections.set(key, { code: key, name: q.section || '', count: 0, sample: null });
        }
        const sec = sections.get(key);
        sec.count += 1;
        if (!sec.sample) sec.sample = q;
      }
      const samples = [];
      for (const sec of sections.values()) {
        const q = sec.sample;
        if (!q) continue;
        samples.push({
          type: q.type,
          sectionCode: q.sectionCode || null,
          question: trim(q.question, 400),
          options: Array.isArray(q.options)
            ? q.options.map((o) => (typeof o === 'string' ? o : o.text))
            : q.optionsRaw
              ? q.optionsRaw
              : undefined,
          answer: trim(q.answer, 500),
        });
        if (samples.length >= 4) break;
      }
      return {
        number: ch.number,
        title: ch.title,
        totalQuestions: (ch.questions || []).length,
        sections: [...sections.values()].map((s) => ({
          code: s.code,
          name: s.name,
          count: s.count,
        })),
        samples,
      };
    });

    const digest = {
      subjectId: subj.id,
      grade,
      subject: subj.name || subj.subject || subj.id,
      dataFile: `/data/${path.basename(subj.dataFile)}`,
      totalChapters: chapters.length,
      totalQuestionsSolved: subj.totalQuestionsSolved,
      chapters,
      note:
        'Samples are excerpts only. Read the full subject JSON when you need more context. ' +
        'Questions must be new: do not copy or lightly reword any existing printed question.',
    };
    const out = path.join(OUT_DIR, `${subj.id}.json`);
    fs.writeFileSync(out, JSON.stringify(digest, null, 1));
    done += 1;
    console.log(
      `${subj.id.padEnd(20)} chapters=${chapters.length} digest=${(
        fs.statSync(out).size / 1024
      ).toFixed(0)}KB`
    );
  }
}
console.log(`wrote ${done} digest(s) to ${path.relative(ROOT, OUT_DIR)}`);
