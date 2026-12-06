import {ArrowRight, CheckCircle2, GraduationCap, Search} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {MATHS_CHAPTERS_BY_CLASS} from '../data/mathsByClass';
import {getTutorialsForChapter} from '../data/tutorialsByClass';
import type {ClassLevel, StudyTab} from '../types/ncert';
import {MathText} from './MathText';

interface TutorialsHubViewProps {
  selectedClass: ClassLevel;
  solvedKeys: string[];
  onSelectClass: (level: ClassLevel) => void;
  onOpenChapter: (
    classLevel: ClassLevel,
    chapterNumber: number,
    tab?: StudyTab,
    exerciseId?: string,
    lessonIndex?: number,
  ) => void;
}

export const TutorialsHubView: React.FC<TutorialsHubViewProps> = ({
  selectedClass,
  solvedKeys,
  onSelectClass,
  onOpenChapter,
}) => {
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<string>('All');

  const chapters = MATHS_CHAPTERS_BY_CLASS[selectedClass];

  const units = useMemo(() => {
    const seen = new Set<string>();
    chapters.forEach((ch) => seen.add(ch.unit));
    return ['All', ...Array.from(seen)];
  }, [chapters]);

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapters
      .filter((ch) => unitFilter === 'All' || ch.unit === unitFilter)
      .map((ch) => {
        const lessons = getTutorialsForChapter(selectedClass, ch);
        const filteredLessons = q
          ? lessons.filter(
              (l) =>
                l.title.toLowerCase().includes(q) ||
                l.simpleIdea.toLowerCase().includes(q) ||
                ch.title.toLowerCase().includes(q) ||
                l.questionTypes?.some((qt) =>
                  `${qt.pattern} ${qt.clue}`.toLowerCase().includes(q),
                ),
            )
          : lessons;
        return {chapter: ch, lessons: filteredLessons};
      })
      .filter((e) => e.lessons.length > 0);
  }, [chapters, selectedClass, unitFilter, query]);

  const totalLessons = useMemo(
    () =>
      chapters.reduce(
        (sum, ch) => sum + getTutorialsForChapter(selectedClass, ch).length,
        0,
      ),
    [chapters, selectedClass],
  );

  const completedLessons = useMemo(
    () =>
      chapters.reduce(
        (sum, ch) =>
          sum +
          getTutorialsForChapter(selectedClass, ch).filter((l) =>
            solvedKeys.includes(`${selectedClass}:tut:${l.id}`),
          ).length,
        0,
      ),
    [chapters, selectedClass, solvedKeys],
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-5 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="text-blue-600 dark:text-blue-400">Guided Tutorials</span>
            <span aria-hidden="true">·</span>
            <span>Class {selectedClass} Mathematics</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {completedLessons}/{totalLessons} lessons completed
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            Learn the Concept Before Solving NCERT
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every lesson breaks down the core idea, shows how to spot question patterns, walks through official NCERT solved examples, and unlocks practice questions.
          </p>
        </div>

        <div
          role="group"
          aria-label="Choose class for tutorials"
          className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 shrink-0 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {(['9', '10', '11', '12'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                onSelectClass(lvl);
                setUnitFilter('All');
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
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {units.map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                unitFilter === u
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {u}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter lessons or topics..."
            aria-label="Filter tutorial lessons"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Chapter Tutorials List */}
      <div className="mt-6 space-y-4">
        {entries.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-white px-6 py-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            No tutorial lessons match "{query}".
          </div>
        ) : (
          entries.map(({chapter, lessons}) => (
            <div
              key={`${selectedClass}-${chapter.number}`}
              className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3.5 dark:border-zinc-800">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                      Chapter {String(chapter.number).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.unit}</span>
                  </div>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {chapter.title}
                  </h2>
                </div>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {lessons.map((lesson, idx) => {
                  const done = solvedKeys.includes(`${selectedClass}:tut:${lesson.id}`);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() =>
                        onOpenChapter(
                          selectedClass,
                          chapter.number,
                          'tutorials',
                          undefined,
                          idx,
                        )
                      }
                      className="group flex flex-col justify-between rounded-lg border border-zinc-200/90 bg-zinc-50 p-4 text-left transition-colors hover:border-blue-500 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-blue-500 dark:hover:bg-zinc-900"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400">
                            <GraduationCap className="h-3.5 w-3.5" />
                            Lesson {idx + 1}
                          </span>
                          {done && (
                            <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Completed
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                          {lesson.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          <MathText text={lesson.simpleIdea} />
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-2.5 text-xs dark:border-zinc-800">
                        <span className="text-zinc-500 dark:text-zinc-400">
                          {lesson.questionTypes?.length ?? 0} question patterns ·{' '}
                          {lesson.solvableTargets.reduce(
                            (sum, t) => sum + t.questionNumbers.length,
                            0,
                          )}{' '}
                          practice Qs
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400">
                          Start
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
