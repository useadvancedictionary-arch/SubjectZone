/**
 * SubjectZone - Subject Data Adapter
 *
 * Not every subject file uses the same shape:
 *   - most:   { chapters: [{ number, title, questions: [...] }] }
 *   - legacy: a flat array of questions carrying `chapter`
 *   - legacy: { lessons: [...], solvedItems|solved: [...] }
 *
 * normalizeSubjectData() converts all three into the chapters shape, and
 * appendPracticeChapter() adds an original practice set as a final chapter.
 */

function chapterShell(number, title, extra = {}) {
  return {
    number,
    title: title || `Chapter ${number}`,
    questions: [],
    totalQuestions: 0,
    ...extra,
  };
}

function finishChapters(map) {
  const chapters = [...map.values()].sort((a, b) => a.number - b.number);
  chapters.forEach((ch) => {
    ch.totalQuestions = ch.questions.length;
  });
  return chapters;
}

export function normalizeSubjectData(raw) {
  if (!raw) return { chapters: [] };

  // Canonical shape
  if (!Array.isArray(raw) && Array.isArray(raw.chapters)) {
    return raw;
  }

  // Flat list of items: group by chapter number, or by chapter title when the
  // source uses names instead of numbers (e.g. Physics IX).
  if (Array.isArray(raw)) {
    const byChapter = new Map();
    let nextNumber = 1;
    for (const q of raw) {
      const rawChapter = q.chapter;
      const numeric = Number(rawChapter);
      const usesTitle =
        rawChapter !== undefined &&
        rawChapter !== null &&
        String(rawChapter).trim() !== '' &&
        !Number.isFinite(numeric);
      const key = usesTitle ? `title:${String(rawChapter).trim()}` : `num:${numeric || 1}`;
      if (!byChapter.has(key)) {
        byChapter.set(
          key,
          usesTitle
            ? chapterShell(nextNumber++, String(rawChapter).trim())
            : chapterShell(numeric || 1, `Chapter ${numeric || 1}`)
        );
      }
      byChapter.get(key).questions.push(q);
    }
    return { chapters: finishChapters(byChapter) };
  }

  // Lessons shape: one chapter per lesson, items keyed by `lesson`
  if (Array.isArray(raw.lessons)) {
    const items = raw.solvedItems || raw.solved || [];
    const byChapter = new Map();

    for (const lesson of raw.lessons) {
      const n = Number(lesson.number ?? lesson.num) || byChapter.size + 1;
      byChapter.set(
        n,
        chapterShell(n, lesson.title, {
          startPage: lesson.pageStart ?? lesson.pdf_page ?? null,
          endPage: lesson.pageEnd ?? null,
          lessonType: lesson.type ?? lesson.sectionType ?? null,
        })
      );
    }

    for (const q of items) {
      const n = Number(q.lesson) || 1;
      if (!byChapter.has(n)) byChapter.set(n, chapterShell(n, `Lesson ${n}`));
      byChapter.get(n).questions.push(q);
    }

    return { ...raw, chapters: finishChapters(byChapter) };
  }

  return { ...raw, chapters: [] };
}

function optionObjects(items) {
  return items.map((text, i) => ({ key: String.fromCharCode(97 + i), text }));
}

function practiceSectionName(type) {
  return type === 'mcq' ? 'Original MCQs' : 'Original Short Answers';
}

/**
 * Append a practice set as the last chapter of a normalized subject.
 * `practice` shape:
 *   { subjectId, title, items: [{ chapterNumber, type, question, options[],
 *     correctAnswer, answer, explanation }] }
 */
export function appendPracticeChapter(subjectData, practice, subjectId) {
  if (!subjectData || !practice || !Array.isArray(practice.items) || !practice.items.length) {
    return subjectData;
  }
  if (!Array.isArray(subjectData.chapters)) subjectData.chapters = [];

  const lastNumber = subjectData.chapters.reduce(
    (max, ch) => Math.max(max, Number(ch.number) || 0),
    0
  );
  const chapterNumber = lastNumber + 1;
  const chapter = chapterShell(
    chapterNumber,
    practice.title || 'Practice Questions — Original',
    { isPractice: true, bookStart: null, bookEnd: null, startPage: null, endPage: null }
  );

  const ordered = [
    ...practice.items.filter((q) => q.type === 'mcq'),
    ...practice.items.filter((q) => q.type !== 'mcq'),
  ];

  const counters = { mcq: 0, sq: 0 };
  ordered.forEach((item) => {
    const isMcq = item.type === 'mcq';
    counters[isMcq ? 'mcq' : 'sq'] += 1;
    const n = counters[isMcq ? 'mcq' : 'sq'];
    const options = isMcq
      ? Array.isArray(item.options) && item.options.every((o) => typeof o === 'object')
        ? item.options
        : optionObjects(item.options || [])
      : undefined;

    chapter.questions.push({
      id: `practice_${subjectId}_${isMcq ? 'mcq' : 'sq'}_${n}`,
      chapter: chapterNumber,
      section: practiceSectionName(item.type),
      sectionCode: isMcq ? 'PR-MCQ' : 'PR-SQ',
      type: isMcq ? 'mcq' : 'sq',
      number: String(n),
      question: item.question,
      answer: item.answer || (isMcq ? item.correctAnswer : ''),
      explanation: item.explanation || '',
      options,
      optionsRaw: isMcq ? options.map((o) => `(${o.key}) ${o.text}`).join('; ') : undefined,
      correctAnswer: isMcq ? item.correctAnswer : undefined,
      pdfPage: null,
      bookPage: null,
      isPractice: true,
      sourceChapter: item.chapterNumber ?? null,
    });
  });

  chapter.totalQuestions = chapter.questions.length;
  subjectData.chapters.push(chapter);
  return subjectData;
}
