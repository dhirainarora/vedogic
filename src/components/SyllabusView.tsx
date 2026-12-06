import {ArrowLeft, CheckCircle2, MinusCircle, RefreshCw} from 'lucide-react';
import React, {useState} from 'react';
import {RATIONALISATION_BY_CLASS} from '../data/curriculumMeta';
import type {ClassLevel} from '../types/ncert';

interface SyllabusViewProps {
  initialClass?: ClassLevel;
  onBackToCatalog: (level: ClassLevel) => void;
}

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  initialClass = '11',
  onBackToCatalog,
}) => {
  const [classLevel, setClassLevel] = useState<ClassLevel>(initialClass);
  const [filter, setFilter] = useState<'All' | 'Retained' | 'Updated' | 'Removed'>('All');

  const rows = RATIONALISATION_BY_CLASS[classLevel];
  const filtered =
    filter === 'All' ? rows : rows.filter((item) => item.status === filter);

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6 dark:border-stone-800">
        <div>
          <button
            type="button"
            onClick={() => onBackToCatalog(classLevel)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Class {classLevel} Chapters
          </button>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
            Rationalised NCERT Syllabus · Class {classLevel}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
            Chapter-by-chapter mapping from legacy editions to the latest rationalised NCERT Mathematics textbooks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-800 dark:bg-stone-900">
            {(['9', '10', '11', '12'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setClassLevel(lvl)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  classLevel === lvl
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                Class {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-0.5 rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-800 dark:bg-stone-900">
            {(['All', 'Updated', 'Retained', 'Removed'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-400">
              <th className="px-4 py-3 whitespace-nowrap">Old Ch.</th>
              <th className="px-4 py-3 whitespace-nowrap">Latest Ch.</th>
              <th className="px-4 py-3">Chapter Title</th>
              <th className="px-4 py-3 whitespace-nowrap">Status</th>
              <th className="px-4 py-3">Rationalisation Summary</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
            {filtered.map((row) => (
              <tr
                key={`${classLevel}-${row.oldChapter}-${row.title}`}
                className="transition-colors hover:bg-stone-50/70 dark:hover:bg-stone-800/40"
              >
                <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400 whitespace-nowrap">
                  {row.oldChapter}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums text-stone-950 dark:text-stone-100 whitespace-nowrap">
                  {row.newChapter}
                </td>
                <td className="px-4 py-3.5 font-medium text-stone-950 dark:text-stone-100">
                  {row.title}
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap">
                  {row.status === 'Retained' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Retained
                    </span>
                  )}
                  {row.status === 'Updated' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                      <RefreshCw className="h-3.5 w-3.5" />
                      Updated
                    </span>
                  )}
                  {row.status === 'Removed' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">
                      <MinusCircle className="h-3.5 w-3.5" />
                      Removed
                    </span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-stone-600 dark:text-stone-400 leading-relaxed">
                  {row.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
