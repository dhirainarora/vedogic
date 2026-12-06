import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  GraduationCap,
  Lightbulb,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import React, {useEffect, useMemo, useState} from 'react';
import type {ChapterData, ClassLevel, NcertExampleItem} from '../types/ncert';
import {MathText} from './MathText';

interface ExamplesViewProps {
  classLevel: ClassLevel;
  chapter: ChapterData;
  examples: NcertExampleItem[];
  solvedKeys: string[];
  largeReadingText: boolean;
  onToggleSolved: (exampleId: string) => void;
  onOpenTutorialLesson: (lessonIndex: number) => void;
  onOpenExercises: () => void;
}

function parseStep(raw: string): {title?: string; body: string} {
  const match = raw.match(/^\*\*([^*\n]+?)\*\*:?\s*(?:\n|\s+|$)([\s\S]*)$/);
  if (match && match[2].trim().length > 0) {
    return {
      title: match[1].replace(/:$/, '').trim(),
      body: match[2].trim(),
    };
  }
  return {body: raw};
}

export const ExamplesView: React.FC<ExamplesViewProps> = ({
  classLevel,
  chapter,
  examples,
  solvedKeys,
  largeReadingText,
  onToggleSolved,
  onOpenTutorialLesson,
  onOpenExercises,
}) => {
  const [practiceMode, setPracticeMode] = useState(false);
  const [expandedById, setExpandedById] = useState<Record<string, boolean>>({});
  const [revealedStepsById, setRevealedStepsById] = useState<Record<string, number>>({});
  const [methodById, setMethodById] = useState<Record<string, 'primary' | 'alternate'>>({});
  const [topicFilter, setTopicFilter] = useState<string>('All');

  useEffect(() => {
    const initialExpanded: Record<string, boolean> = {};
    examples.forEach((ex) => {
      initialExpanded[ex.id] = true;
    });
    setExpandedById(initialExpanded);
    setRevealedStepsById({});
    setMethodById({});
    setTopicFilter('All');
    setPracticeMode(false);
  }, [classLevel, chapter.number, examples]);

  const toScopedKey = (exId: string) => `${classLevel}:ex:${exId}`;

  const topics = useMemo(() => {
    const set = new Set<string>();
    examples.forEach((e) => set.add(e.topic));
    return ['All', ...Array.from(set)];
  }, [examples]);

  const visibleExamples = useMemo(() => {
    if (topicFilter === 'All') return examples;
    return examples.filter((e) => e.topic === topicFilter);
  }, [examples, topicFilter]);

  const solvedCount = useMemo(
    () => examples.filter((e) => solvedKeys.includes(toScopedKey(e.id))).length,
    [examples, solvedKeys, classLevel],
  );

  const readingTextClass = largeReadingText
    ? 'text-[17px] leading-[1.8]'
    : 'text-[15px] leading-[1.7]';

  const handleTogglePracticeMode = () => {
    const next = !practiceMode;
    setPracticeMode(next);
    if (next) {
      setExpandedById({});
      setRevealedStepsById({});
    } else {
      const openAll: Record<string, boolean> = {};
      examples.forEach((ex) => {
        openAll[ex.id] = true;
      });
      setExpandedById(openAll);
    }
  };

  if (examples.length === 0) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
        No standalone NCERT examples listed for this chapter yet. Check NCERT Textbook or Tutorials.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Reader Controls */}
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-stone-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500 dark:text-stone-400">
            <span className="font-mono font-semibold text-stone-800 dark:text-stone-200">
              NCERT Textbook Solved Examples
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
              {solvedCount} / {examples.length} practiced
            </span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-stone-950 dark:text-stone-50">
            Solved Examples · Chapter {chapter.number}
          </h2>
          <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">
            Official in-chapter textbook examples with Given, Formula Used, step-by-step reasoning, and exam takeaways.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePracticeMode}
            title="Hides example solutions so you can solve them yourself step-by-step"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              practiceMode
                ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {practiceMode ? 'Try Yourself Mode On' : 'Try Yourself First'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print NCERT examples"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Topic Filter & Quick-Jump Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        {topics.length > 2 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setTopicFilter(topic)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  topicFilter === topic
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : 'border border-stone-200 bg-white text-stone-600 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        ) : (
          <div />
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {visibleExamples.map((ex) => {
            const done = solvedKeys.includes(toScopedKey(ex.id));
            return (
              <a
                key={ex.id}
                href={`#${ex.id}`}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                  done
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-600'
                }`}
              >
                <span>{ex.number}</span>
                {done && <Check className="h-3 w-3" />}
              </a>
            );
          })}
        </div>
      </div>

      {/* Examples List */}
      <div className="space-y-5">
        {visibleExamples.map((ex) => {
          const isOpen = Boolean(expandedById[ex.id]);
          const isDone = solvedKeys.includes(toScopedKey(ex.id));
          const method = methodById[ex.id] ?? 'primary';
          const hasAlt = Boolean(ex.alternateMethod);
          const activeSteps =
            hasAlt && method === 'alternate' ? ex.alternateMethod!.steps : ex.steps;
          const activeAnswer =
            hasAlt && method === 'alternate' && ex.alternateMethod?.answer
              ? ex.alternateMethod.answer
              : ex.answer;

          const revealedCount = practiceMode
            ? Math.min(activeSteps.length, revealedStepsById[ex.id] ?? 1)
            : activeSteps.length;
          const visibleSteps = activeSteps.slice(0, revealedCount);
          const hasMoreSteps = practiceMode && revealedCount < activeSteps.length;

          return (
            <article
              key={ex.id}
              id={ex.id}
              className="scroll-mt-20 rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900"
            >
              {/* Unboxed Metadata Line + Action */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-mono font-semibold text-stone-900 dark:text-stone-200">
                      {ex.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ex.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ex.difficulty}</span>
                  </div>

                  <div className={`mt-2 ${readingTextClass} font-medium text-stone-950 dark:text-stone-50`}>
                    <MathText text={ex.question} />
                  </div>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSolved(ex.id)}
                    aria-pressed={isDone}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-stone-200 bg-white text-stone-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {isDone ? 'Understood' : 'Mark Understood'}
                  </button>
                </div>
              </div>

              {/* Action Row */}
              <div className="no-print mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextOpen = !isOpen;
                    setExpandedById((prev) => ({...prev, [ex.id]: nextOpen}));
                    if (nextOpen && practiceMode && !revealedStepsById[ex.id]) {
                      setRevealedStepsById((prev) => ({...prev, [ex.id]: 1}));
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isOpen
                      ? 'border border-stone-200 bg-stone-100 text-stone-800 hover:bg-stone-200 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
                      : 'bg-stone-900 text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white'
                  }`}
                >
                  {isOpen ? (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" />
                      Hide Solution
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" />
                      {practiceMode ? 'Check Step 1' : 'View Solution'}
                    </>
                  )}
                </button>

                {typeof ex.tutorialIndex === 'number' && (
                  <button
                    type="button"
                    onClick={() => onOpenTutorialLesson(ex.tutorialIndex!)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700 whitespace-nowrap"
                  >
                    <GraduationCap className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                    Learn Concept in Tutorial
                  </button>
                )}
              </div>

              {/* Structured Solution */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{opacity: 0, height: 0}}
                    animate={{opacity: 1, height: 'auto'}}
                    exit={{opacity: 0, height: 0}}
                    transition={{duration: 0.16}}
                    className="overflow-hidden"
                  >
                    <div className="solution-math mt-5 border-t border-stone-200 pt-5 dark:border-stone-800">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                        <h3 className="font-display text-sm font-semibold text-stone-950 dark:text-stone-50">
                          Step-by-Step NCERT Solution
                        </h3>

                        {hasAlt && (
                          <div className="no-print flex items-center gap-1 rounded-lg bg-stone-100 p-0.5 dark:bg-stone-800">
                            <button
                              type="button"
                              onClick={() =>
                                setMethodById((prev) => ({...prev, [ex.id]: 'primary'}))
                              }
                              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                                method === 'primary'
                                  ? 'bg-white text-stone-950 shadow-2xs dark:bg-stone-900 dark:text-stone-50'
                                  : 'text-stone-600 dark:text-stone-400'
                              }`}
                            >
                              Standard NCERT
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setMethodById((prev) => ({...prev, [ex.id]: 'alternate'}))
                              }
                              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                                method === 'alternate'
                                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
                                  : 'text-stone-600 dark:text-stone-400'
                              }`}
                            >
                              Alternate Method
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Given / To Find / Formula */}
                      {(ex.given || ex.toFind || ex.formulaUsed) && method === 'primary' && (
                        <div className="mb-4 space-y-1.5 rounded-lg bg-stone-50 px-4 py-3.5 text-sm text-stone-700 dark:bg-stone-950/60 dark:text-stone-300">
                          {ex.given && (
                            <div>
                              <span className="font-semibold text-stone-950 dark:text-stone-100">
                                Given:{' '}
                              </span>
                              <MathText text={ex.given} />
                            </div>
                          )}
                          {ex.toFind && (
                            <div>
                              <span className="font-semibold text-stone-950 dark:text-stone-100">
                                To Find / Prove:{' '}
                              </span>
                              <MathText text={ex.toFind} />
                            </div>
                          )}
                          {ex.formulaUsed && (
                            <div>
                              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                Formula / Rule:{' '}
                              </span>
                              <MathText text={ex.formulaUsed} />
                            </div>
                          )}
                        </div>
                      )}

                      {hasAlt && method === 'alternate' && (
                        <div className="mb-4 rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-700 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-300">
                          <div className="font-semibold text-stone-900 dark:text-stone-100">
                            <MathText text={ex.alternateMethod!.title} />
                          </div>
                          {ex.alternateMethod?.whenToUse && (
                            <div className="mt-1 text-stone-600 dark:text-stone-400">
                              <MathText text={ex.alternateMethod.whenToUse} />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Numbered Solution Steps */}
                      <ol
                        className={`divide-y divide-stone-100 ${readingTextClass} text-stone-800 dark:divide-stone-800/80 dark:text-stone-200`}
                      >
                        {visibleSteps.map((raw, sIdx) => {
                          const parsed = parseStep(raw);
                          return (
                            <li key={sIdx} className="py-3 first:pt-1 last:pb-2">
                              <div className="flex items-baseline gap-2.5">
                                <span className="font-mono text-xs font-semibold tabular-nums text-stone-500 shrink-0 dark:text-stone-400">
                                  Step {sIdx + 1}
                                </span>
                                {parsed.title && (
                                  <span className="font-display text-sm font-semibold text-stone-950 dark:text-stone-50">
                                    <MathText text={parsed.title} />
                                  </span>
                                )}
                              </div>
                              <div className="mt-1.5 min-w-0">
                                <MathText text={parsed.body} />
                              </div>
                            </li>
                          );
                        })}
                      </ol>

                      {hasMoreSteps ? (
                        <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedStepsById((prev) => ({
                                ...prev,
                                [ex.id]: revealedCount + 1,
                              }))
                            }
                            className="rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950"
                          >
                            Reveal Step {revealedCount + 1} of {activeSteps.length}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedStepsById((prev) => ({
                                ...prev,
                                [ex.id]: activeSteps.length,
                              }))
                            }
                            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
                          >
                            Show All Steps
                          </button>
                        </div>
                      ) : (
                        <div className="mt-4 space-y-3">
                          <div className="flex items-start gap-2.5 rounded-lg bg-emerald-50/75 px-4 py-3 text-sm font-medium text-stone-900 dark:bg-emerald-950/35 dark:text-stone-100">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                            <div className="min-w-0 flex-1">
                              <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                                Answer:{' '}
                              </span>
                              <MathText text={activeAnswer} />
                            </div>
                          </div>

                          <div className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                            <div>
                              <span className="font-semibold text-stone-900 dark:text-stone-200">
                                Key Takeaway:{' '}
                              </span>
                              <MathText text={ex.keyTakeaway} />
                            </div>
                          </div>

                          {practiceMode && (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedStepsById((prev) => ({...prev, [ex.id]: 1}))
                              }
                              className="no-print inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                            >
                              <RotateCcw className="h-3 w-3" />
                              Reset Steps
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA to Exercises */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-5 py-4 dark:border-stone-800 dark:bg-stone-900">
        <div className="text-sm text-stone-600 dark:text-stone-400">
          Comfortable with the solved examples? Put them into practice on the exercises.
        </div>
        <button
          type="button"
          onClick={onOpenExercises}
          className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Next: Exercise Solutions
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
