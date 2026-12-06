import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Lightbulb,
  Search,
} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {MATHS_CHAPTERS_BY_CLASS} from '../data/mathsByClass';
import {getNcertExamplesForChapter} from '../data/ncertExamplesByClass';
import type {ClassLevel, NcertExampleItem, StudyTab} from '../types/ncert';
import {MathText} from './MathText';

interface ExamplesHubViewProps {
  selectedClass: ClassLevel;
  solvedKeys: string[];
  onSelectClass: (level: ClassLevel) => void;
  onToggleSolved: (classLevel: ClassLevel, itemKey: string) => void;
  onOpenChapter: (
    classLevel: ClassLevel,
    chapterNumber: number,
    tab?: StudyTab,
  ) => void;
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

export const ExamplesHubView: React.FC<ExamplesHubViewProps> = ({
  selectedClass,
  solvedKeys,
  onSelectClass,
  onToggleSolved,
  onOpenChapter,
}) => {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<
    'all' | 'Foundation' | 'Standard' | 'Exam Favorite'
  >('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const chapters = MATHS_CHAPTERS_BY_CLASS[selectedClass];

  const allExamples = useMemo(() => {
    const items: {
      chapterNumber: number;
      chapterTitle: string;
      example: NcertExampleItem;
    }[] = [];
    for (const ch of chapters) {
      for (const ex of getNcertExamplesForChapter(selectedClass, ch)) {
        items.push({
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          example: ex,
        });
      }
    }
    return items;
  }, [chapters, selectedClass]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allExamples.filter(({chapterNumber, chapterTitle, example}) => {
      if (chapterFilter !== 'all' && chapterNumber !== chapterFilter) return false;
      if (difficultyFilter !== 'all' && example.difficulty !== difficultyFilter) {
        return false;
      }
      if (!q) return true;
      return (
        example.number.toLowerCase().includes(q) ||
        example.topic.toLowerCase().includes(q) ||
        example.question.toLowerCase().includes(q) ||
        example.keyTakeaway.toLowerCase().includes(q) ||
        chapterTitle.toLowerCase().includes(q)
      );
    });
  }, [allExamples, chapterFilter, difficultyFilter, query]);

  const understoodCount = useMemo(
    () =>
      allExamples.filter(({example}) =>
        solvedKeys.includes(`${selectedClass}:ex:${example.id}`),
      ).length,
    [allExamples, selectedClass, solvedKeys],
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-5 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="text-emerald-700 dark:text-emerald-400">
              Official NCERT Solved Examples
            </span>
            <span aria-hidden="true">·</span>
            <span>Class {selectedClass} Mathematics</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {understoodCount}/{allExamples.length} understood
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            NCERT Textbook Solved Examples
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Board exams frequently pull directly from NCERT solved examples. Review every example across all chapters with Given, Formula Used, and Key Takeaways.
          </p>
        </div>

        <div
          role="group"
          aria-label="Choose class for examples"
          className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 shrink-0 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {(['9', '10', '11', '12'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                onSelectClass(lvl);
                setChapterFilter('all');
              }}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedClass === lvl
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Class {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
            {(['all', 'Foundation', 'Standard', 'Exam Favorite'] as const).map(
              (diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    difficultyFilter === diff
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {diff === 'all' ? 'All Levels' : diff}
                </button>
              ),
            )}
          </div>

          <select
            aria-label="Filter examples by chapter"
            value={chapterFilter}
            onChange={(e) =>
              setChapterFilter(
                e.target.value === 'all' ? 'all' : Number(e.target.value),
              )
            }
            className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <option value="all">All {chapters.length} Chapters</option>
            {chapters.map((ch) => (
              <option key={ch.number} value={ch.number}>
                Ch. {String(ch.number).padStart(2, '0')}: {ch.title}
              </option>
            ))}
          </select>
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search examples or topics..."
            aria-label="Search NCERT examples"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Examples List */}
      <div className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-white px-6 py-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            No NCERT examples match the selected filters.
          </div>
        ) : (
          filtered.map(({chapterNumber, chapterTitle, example}) => {
            const isOpen = Boolean(expandedIds[example.id]);
            const understood = solvedKeys.includes(
              `${selectedClass}:ex:${example.id}`,
            );

            return (
              <article
                key={example.id}
                className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                        <FileCheck2 className="h-3.5 w-3.5" />
                        {example.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Ch. {chapterNumber}: {chapterTitle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{example.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{example.difficulty}</span>
                    </div>

                    <div className="mt-2.5 text-[15px] font-medium leading-relaxed text-zinc-950 dark:text-zinc-100">
                      <MathText text={example.question} />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleSolved(selectedClass, `ex:${example.id}`)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        understood
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {understood ? 'Understood' : 'Mark Done'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIds((prev) => ({
                          ...prev,
                          [example.id]: !prev[example.id],
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 whitespace-nowrap"
                    >
                      {isOpen ? (
                        <>
                          Hide Solution
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          View Solution
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenChapter(selectedClass, chapterNumber, 'examples')
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap"
                    >
                      Open in Chapter
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-5 space-y-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    {(example.given || example.toFind || example.formulaUsed) && (
                      <div className="grid gap-3 rounded-lg border border-zinc-200/80 bg-zinc-50 p-3.5 text-xs sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                        {example.given && (
                          <div>
                            <div className="font-semibold text-zinc-700 dark:text-zinc-300">
                              Given
                            </div>
                            <div className="mt-1 leading-relaxed text-zinc-600 dark:text-zinc-400">
                              <MathText text={example.given} />
                            </div>
                          </div>
                        )}
                        {example.toFind && (
                          <div>
                            <div className="font-semibold text-zinc-700 dark:text-zinc-300">
                              To Find / Prove
                            </div>
                            <div className="mt-1 leading-relaxed text-zinc-600 dark:text-zinc-400">
                              <MathText text={example.toFind} />
                            </div>
                          </div>
                        )}
                        {example.formulaUsed && (
                          <div>
                            <div className="font-semibold text-blue-700 dark:text-blue-400">
                              Formula Used
                            </div>
                            <div className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
                              <MathText text={example.formulaUsed} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <ol className="space-y-3">
                      {example.steps.map((raw, sIdx) => {
                        const {title, body} = parseStep(raw);
                        return (
                          <li
                            key={sIdx}
                            className="flex gap-3 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200"
                          >
                            <span className="mt-0.5 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0">
                              {String(sIdx + 1).padStart(2, '0')}.
                            </span>
                            <div className="solution-math min-w-0 flex-1">
                              {title && (
                                <div className="font-display text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                                  {title}
                                </div>
                              )}
                              <div className={title ? 'mt-0.5' : ''}>
                                <MathText text={body} />
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ol>

                    <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/60 px-4 py-2.5 text-sm font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                      <span className="font-semibold">Final Answer: </span>
                      <MathText text={example.answer} />
                    </div>

                    <div className="flex items-start gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      <div>
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          Key Takeaway:{' '}
                        </span>
                        <MathText text={example.keyTakeaway} />
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
};
