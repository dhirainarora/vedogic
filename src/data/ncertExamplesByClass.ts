import type {ChapterData, ClassLevel, NcertExampleItem} from '../types/ncert';
import {CLASS_09_10_NCERT_EXAMPLES} from './ncertExamples/class09_10';
import {CLASS_11_12_NCERT_EXAMPLES} from './ncertExamples/class11_12';

const ALL_NCERT_EXAMPLES: Record<string, NcertExampleItem[]> = {
  ...CLASS_09_10_NCERT_EXAMPLES,
  ...CLASS_11_12_NCERT_EXAMPLES,
};

export function getNcertExamplesForChapter(
  classLevel: ClassLevel,
  chapter: ChapterData,
): NcertExampleItem[] {
  const key = `${classLevel}:${chapter.number}`;
  const curated = ALL_NCERT_EXAMPLES[key] ?? [];
  if (curated.length > 0) return curated;

  // Fallback: extract any examples declared inside chapter.concepts
  const fallback: NcertExampleItem[] = [];
  chapter.concepts.forEach((c, cIdx) => {
    const list = c.examples ?? (c.example ? [c.example] : []);
    list.forEach((ex, exIdx) => {
      fallback.push({
        id: `ex-${classLevel}-${chapter.number}-c${cIdx}-${exIdx}`,
        number: ex.label ?? `Example ${fallback.length + 1}`,
        topic: c.title,
        difficulty: 'Standard',
        question: ex.prompt,
        steps: [ex.solution],
        answer: ex.solution,
        keyTakeaway: `Apply the core result from ${c.title} directly.`,
        tutorialIndex: 0,
      });
    });
  });

  return fallback;
}
