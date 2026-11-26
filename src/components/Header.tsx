import {Moon, Search, Star, Sun} from 'lucide-react';
import React from 'react';
import type {ClassLevel} from '../types/ncert';

interface HeaderProps {
  activeView: 'catalog' | 'chapter' | 'syllabus' | 'important';
  selectedClass: ClassLevel;
  importantCount: number;
  isDark: boolean;
  onSelectClass: (level: ClassLevel) => void;
  onOpenSyllabus: () => void;
  onOpenImportant: () => void;
  onOpenSearch: () => void;
  onToggleTheme: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  selectedClass,
  importantCount,
  isDark,
  onSelectClass,
  onOpenSyllabus,
  onOpenImportant,
  onOpenSearch,
  onToggleTheme,
  onGoHome,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Brand + Single Unified Class Selector */}
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-zinc-50"
          >
            Vedogic
          </button>

          <span aria-hidden="true" className="hidden sm:inline text-zinc-300 dark:text-zinc-700">
            /
          </span>

          <div
            role="group"
            aria-label="Select Class"
            className="flex items-center rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900"
          >
            {(['9', '10', '11', '12'] as const).map((lvl) => {
              const active = selectedClass === lvl && activeView !== 'syllabus' && activeView !== 'important';
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onSelectClass(lvl)}
                  className={`select-none rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  <span className="hidden sm:inline">Class </span>
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Zone 2: Center Command Search Bar */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden md:flex w-full max-w-sm items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
            <span>Search chapters, formulas, or exercises...</span>
          </span>
          <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
            ⌘K
          </kbd>
        </button>

        {/* Zone 3: Right Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenSyllabus}
            className={`select-none rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'syllabus'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            Syllabus
          </button>

          <button
            type="button"
            onClick={onOpenImportant}
            className={`select-none inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeView === 'important'
                ? 'bg-amber-500 text-white dark:bg-amber-500 dark:text-zinc-950'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                importantCount > 0 && activeView !== 'important'
                  ? 'text-amber-500 fill-amber-500'
                  : ''
              }`}
            />
            <span>Important</span>
            {importantCount > 0 && (
              <span className="font-mono text-[11px] tabular-nums opacity-85">
                ({importantCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
