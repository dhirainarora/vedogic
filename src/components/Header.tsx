import {BookOpen, Moon, Search, Sun} from 'lucide-react';
import React from 'react';
import type {ThemeMode} from '../types/ncert';

export type TopNavKey =
  | 'catalog'
  | 'tutorials-hub'
  | 'formulas'
  | 'important'
  | 'chapter'
  | 'syllabus';

interface HeaderProps {
  activeView: TopNavKey;
  importantCount: number;
  themeMode: ThemeMode;
  onNavigateView: (
    view: 'catalog' | 'tutorials-hub' | 'formulas' | 'important',
  ) => void;
  onOpenSearch: () => void;
  onCycleTheme: () => void;
  onGoHome: () => void;
}

const THEME_META: Record<ThemeMode, {label: string; nextAria: string}> = {
  light: {label: 'Day', nextAria: 'Switch to warm paper reading mode'},
  paper: {label: 'Paper', nextAria: 'Switch to night dark mode'},
  dark: {label: 'Night', nextAria: 'Switch to day light mode'},
};

export const Header: React.FC<HeaderProps> = ({
  activeView,
  importantCount,
  themeMode,
  onNavigateView,
  onOpenSearch,
  onCycleTheme,
  onGoHome,
}) => {
  const themeMeta = THEME_META[themeMode];

  const navItems: {
    id: 'catalog' | 'tutorials-hub' | 'formulas' | 'important';
    label: string;
    extra?: string;
  }[] = [
    {id: 'catalog', label: 'Subjects'},
    {id: 'tutorials-hub', label: 'Tutorials'},
    {id: 'formulas', label: 'Formula Vault'},
    {
      id: 'important',
      label: 'Revision',
      extra: importantCount > 0 ? `(${importantCount})` : undefined,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-zinc-50"
        >
          Vedogic
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 h-full"
        >
          {navItems.map((item) => {
            const active =
              activeView === item.id ||
              (item.id === 'catalog' && activeView === 'chapter');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateView(item.id)}
                className={`relative inline-flex h-full items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <span>{item.label}</span>
                {item.extra && (
                  <span className="font-mono text-xs tabular-nums opacity-80">
                    {item.extra}
                  </span>
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search + Theme Switch */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden sm:inline-flex items-center gap-2.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span>Search</span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] dark:bg-zinc-900/15">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="inline-flex sm:hidden h-8 w-8 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={themeMeta.nextAria}
            title={`Reading theme: ${themeMeta.label} (${themeMeta.nextAria})`}
            className="select-none inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 whitespace-nowrap shrink-0"
          >
            {themeMode === 'dark' ? (
              <Moon className="h-3.5 w-3.5" />
            ) : themeMode === 'paper' ? (
              <BookOpen className="h-3.5 w-3.5 text-amber-700" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{themeMeta.label}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
