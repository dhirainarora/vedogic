import {BookOpen, CornerDownLeft, FileText, GraduationCap, Search, X} from 'lucide-react';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {getTutorialsForChapter} from '../data/tutorialsByClass';
import type {ChapterData, ClassLevel} from '../types/ncert';
import {MathText} from './MathText';

interface SearchPaletteProps {
  isOpen: boolean;
  chaptersByClass: Record<ClassLevel, ChapterData[]>;
  activeClass: ClassLevel;
  onClose: () => void;
  onNavigate: (
    classLevel: ClassLevel,
    chapterNumber: number,
    tab: 'tutorials' | 'exercises' | 'concepts',
    exerciseId?: string,
  ) => void;
}

interface SearchResult {
  id: string;
  kind: 'chapter' | 'concept' | 'question' | 'tutorial';
  classLevel: ClassLevel;
  chapterNumber: number;
  chapterTitle: string;
  subtitle: string;
  preview: string;
  tab: 'tutorials' | 'exercises' | 'concepts';
  exerciseId?: string;
}

export const SearchPalette: React.FC<SearchPaletteProps> = ({
  isOpen,
  chaptersByClass,
  activeClass,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | ClassLevel>(activeClass);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setScope(activeClass);
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen, activeClass]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const targetLevels: ClassLevel[] =
      scope === 'all' ? ['9', '10', '11', '12'] : [scope];

    if (!q) {
      const initialList: SearchResult[] = [];
      for (const lvl of targetLevels) {
        for (const ch of chaptersByClass[lvl].slice(0, scope === 'all' ? 2 : 8)) {
          initialList.push({
            id: `ch-${lvl}-${ch.number}`,
            kind: 'chapter',
            classLevel: lvl,
            chapterNumber: ch.number,
            chapterTitle: ch.title,
            subtitle: `Class ${lvl} · Chapter ${ch.number} · ${ch.unit}`,
            preview: ch.summary,
            tab: 'exercises',
          });
        }
      }
      return initialList.slice(0, 10);
    }

    const matches: SearchResult[] = [];
    for (const lvl of targetLevels) {
      for (const ch of chaptersByClass[lvl]) {
        if (
          ch.title.toLowerCase().includes(q) ||
          ch.unit.toLowerCase().includes(q) ||
          `chapter ${ch.number}`.includes(q) ||
          `class ${lvl}`.includes(q)
        ) {
          matches.push({
            id: `ch-${lvl}-${ch.number}`,
            kind: 'chapter',
            classLevel: lvl,
            chapterNumber: ch.number,
            chapterTitle: ch.title,
            subtitle: `Class ${lvl} · Chapter ${ch.number} · ${ch.unit}`,
            preview: ch.summary,
            tab: 'exercises',
          });
        }

        const tutorials = getTutorialsForChapter(lvl, ch);
        for (const tut of tutorials) {
          if (
            tut.title.toLowerCase().includes(q) ||
            tut.simpleIdea.toLowerCase().includes(q) ||
            tut.howToSteps.some((s) => s.toLowerCase().includes(q)) ||
            'tutorial'.includes(q)
          ) {
            matches.push({
              id: `tut-${lvl}-${ch.number}-${tut.id}`,
              kind: 'tutorial',
              classLevel: lvl,
              chapterNumber: ch.number,
              chapterTitle: ch.title,
              subtitle: `Class ${lvl} · Ch. ${ch.number} Tutorial · ${tut.title}`,
              preview: tut.simpleIdea,
              tab: 'tutorials',
            });
          }
        }

        for (const c of ch.concepts) {
          if (
            c.title.toLowerCase().includes(q) ||
            c.explanation.toLowerCase().includes(q)
          ) {
            matches.push({
              id: `concept-${lvl}-${ch.number}-${c.title}`,
              kind: 'concept',
              classLevel: lvl,
              chapterNumber: ch.number,
              chapterTitle: ch.title,
              subtitle: `Class ${lvl} · Ch. ${ch.number} Textbook · ${c.title}`,
              preview: c.explanation,
              tab: 'concepts',
            });
          }
        }

        for (const ex of ch.exercises) {
          for (const item of ex.questions) {
            const altText = item.alternateSolution
              ? `${item.alternateSolution.title} ${item.alternateSolution.steps.join(' ')}`
              : '';
            if (
              item.question.toLowerCase().includes(q) ||
              item.answer.toLowerCase().includes(q) ||
              ex.label.toLowerCase().includes(q) ||
              altText.toLowerCase().includes(q)
            ) {
              matches.push({
                id: `q-${lvl}-${item.id}`,
                kind: 'question',
                classLevel: lvl,
                chapterNumber: ch.number,
                chapterTitle: ch.title,
                subtitle: `Class ${lvl} · Ch. ${ch.number} · ${ex.label} · Q${item.number}`,
                preview: item.question,
                tab: 'exercises',
                exerciseId: ex.id,
              });
            }
          }
        }
      }
    }

    return matches.slice(0, 20);
  }, [query, scope, chaptersByClass]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev - 1 + results.length) % results.length,
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const res = results[activeIndex];
        onNavigate(res.classLevel, res.chapterNumber, res.tab, res.exerciseId);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, results, activeIndex, onClose, onNavigate]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/50 px-4 pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search NCERT Mathematics Classes 9 to 12"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, concepts, formulas, or exercises..."
            className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950/50">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(['all', '9', '10', '11', '12'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScope(s)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  scope === s
                    ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {s === 'all' ? 'All Classes' : `Class ${s}`}
              </button>
            ))}
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-zinc-400">
            ↑↓ navigate · ↵ open
          </span>
        </div>

        <div className="max-h-[58vh] divide-y divide-zinc-100 overflow-y-auto dark:divide-zinc-800">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No chapters, concepts, or exercises match "{query}".
            </div>
          ) : (
            results.map((res, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={res.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onNavigate(res.classLevel, res.chapterNumber, res.tab, res.exerciseId);
                    onClose();
                  }}
                  className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-zinc-100/80 dark:bg-zinc-800/70'
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                  }`}
                >
                  <div className="mt-0.5 text-blue-600 dark:text-blue-400 shrink-0">
                    {res.kind === 'tutorial' ? (
                      <GraduationCap className="h-4 w-4" />
                    ) : res.kind === 'concept' ? (
                      <BookOpen className="h-4 w-4" />
                    ) : (
                      <FileText className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {res.subtitle}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      {res.chapterTitle}
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <MathText text={res.preview} />
                    </div>
                  </div>
                  {isSelected && (
                    <CornerDownLeft className="mt-1 h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
