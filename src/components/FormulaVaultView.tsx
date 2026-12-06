import {ArrowRight, Printer, Search, Sigma} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {MATHS_CHAPTERS_BY_CLASS} from '../data/mathsByClass';
import type {ClassLevel, StudyTab} from '../types/ncert';
import {MathText} from './MathText';

interface FormulaVaultViewProps {
  selectedClass: ClassLevel;
  onSelectClass: (level: ClassLevel) => void;
  onOpenChapter: (
    classLevel: ClassLevel,
    chapterNumber: number,
    tab?: StudyTab,
  ) => void;
}

export const FormulaVaultView: React.FC<FormulaVaultViewProps> = ({
  selectedClass,
  onSelectClass,
  onOpenChapter,
}) => {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');

  const chapters = MATHS_CHAPTERS_BY_CLASS[selectedClass];

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapters
      .filter((ch) => chapterFilter === 'all' || ch.number === chapterFilter)
      .map((ch) => {
        const matchingFormulas = q
          ? ch.formulas.filter(
              (f) =>
                f.name.toLowerCase().includes(q) ||
                f.expression.toLowerCase().includes(q) ||
                ch.title.toLowerCase().includes(q),
            )
          : ch.formulas;
        return {chapter: ch, formulas: matchingFormulas};
      })
      .filter((entry) => entry.formulas.length > 0);
  }, [chapters, chapterFilter, query]);

  const totalFormulas = useMemo(
    () => chapters.reduce((sum, ch) => sum + ch.formulas.length, 0),
    [chapters],
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-5 border-b border-zinc-200 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="text-blue-600 dark:text-blue-400">Formula Vault</span>
            <span aria-hidden="true">·</span>
            <span>Class {selectedClass} Mathematics</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{totalFormulas} core formulas</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            Formulas & Theorems at a Glance
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every key formula, identity, and theorem across Class {selectedClass} organized chapter by chapter for quick revision before practice or exams.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Choose class for formulas"
            className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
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

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Sheet
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formula or chapter..."
            aria-label="Search formula or chapter"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>

        <select
          aria-label="Filter by chapter"
          value={chapterFilter}
          onChange={(e) =>
            setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
          }
          className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
        >
          <option value="all">All {chapters.length} Chapters</option>
          {chapters.map((ch) => (
            <option key={ch.number} value={ch.number}>
              Ch. {String(ch.number).padStart(2, '0')}: {ch.title}
            </option>
          ))}
        </select>
      </div>

      {/* Formula Groups */}
      <div className="mt-6 space-y-6">
        {filteredChapters.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-white px-6 py-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            No formulas match "{query}".
          </div>
        ) : (
          filteredChapters.map(({chapter, formulas}) => (
            <div
              key={`${selectedClass}-${chapter.number}`}
              className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-col gap-3 border-b border-zinc-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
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

                <div className="no-print flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenChapter(selectedClass, chapter.number, 'tutorials')
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 whitespace-nowrap"
                  >
                    Tutorial
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenChapter(selectedClass, chapter.number, 'exercises')
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap"
                  >
                    Open Chapter
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {formulas.map((f) => (
                  <div
                    key={`${chapter.number}-${f.name}`}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      <Sigma className="h-3 w-3 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span className="truncate">{f.name}</span>
                    </div>
                    <div className="mt-2 overflow-x-auto text-sm text-zinc-950 dark:text-zinc-100">
                      <MathText text={`$${f.expression}$`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};
