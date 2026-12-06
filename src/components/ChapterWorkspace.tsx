import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eraser,
  Eye,
  GraduationCap,
  HelpCircle,
  NotebookPen,
  Printer,
  Sigma,
  Star,
  Type,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {getNcertExamplesForChapter} from '../data/ncertExamplesByClass';
import {getTutorialsForChapter} from '../data/tutorialsByClass';
import type {ChapterData, ClassLevel, StudyTab} from '../types/ncert';
import {MathText} from './MathText';
import {NcertBookReader} from './NcertBookReader';
import {QuestionFigure} from './QuestionFigure';
import {TutorialsView} from './TutorialsView';

interface ChapterWorkspaceProps {
  classLevel: ClassLevel;
  chapter: ChapterData;
  allChapters: ChapterData[];
  initialTab?: StudyTab;
  initialExerciseId?: string;
  initialLessonIndex?: number;
  importantKeys: string[];
  solvedKeys: string[];
  onToggleImportant: (questionId: string) => void;
  onToggleSolved: (itemKey: string) => void;
  onSelectChapter: (
    chapterNumber: number,
    tab?: StudyTab,
    exId?: string,
  ) => void;
  onTabChange?: (tab: StudyTab, exId?: string) => void;
  onBackToChapters: () => void;
}

function parseSolutionStep(raw: string): {title?: string; body: string} {
  const match = raw.match(/^\*\*([^*\n]+?)\*\*:?\s*(?:\n|\s+|$)([\s\S]*)$/);
  if (match && match[2].trim().length > 0) {
    return {
      title: match[1].replace(/:$/, '').trim(),
      body: match[2].trim(),
    };
  }
  return {body: raw};
}

const SCRATCHPAD_SYMBOLS = ['√', 'π', 'θ', '²', '³', '≤', '≥', '≠', '→', '∈', '∪', '∩', '∫', '∑', '∞'];

function normalizeStudyTab(t?: StudyTab): 'tutorials' | 'exercises' | 'concepts' {
  if (t === 'exercises' || t === 'concepts' || t === 'tutorials') {
    return t;
  }
  return 'tutorials';
}

export const ChapterWorkspace: React.FC<ChapterWorkspaceProps> = ({
  classLevel,
  chapter,
  allChapters,
  initialTab = 'tutorials',
  initialExerciseId,
  initialLessonIndex = 0,
  importantKeys,
  solvedKeys,
  onToggleImportant,
  onToggleSolved,
  onSelectChapter,
  onTabChange,
  onBackToChapters,
}) => {
  const [tab, setTab] = useState<'tutorials' | 'exercises' | 'concepts'>(() =>
    normalizeStudyTab(initialTab),
  );
  const [tutorialLessonIdx, setTutorialLessonIdx] = useState<number>(initialLessonIndex);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(
    initialExerciseId ?? chapter.exercises[0]?.id ?? '',
  );
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  const [revealedStepsByQuestion, setRevealedStepsByQuestion] = useState<Record<string, number>>({});
  const [expandedHints, setExpandedHints] = useState<Record<string, boolean>>({});
  const [activeMethodByQuestion, setActiveMethodByQuestion] = useState<
    Record<string, 'primary' | 'alternate'>
  >({});
  const [activeSubPartByQuestion, setActiveSubPartByQuestion] = useState<
    Record<string, 'all' | number>
  >({});
  const [focusedTutorialFilter, setFocusedTutorialFilter] = useState<{
    tutorialTitle: string;
    exerciseId: string;
    questionNumbers: string[];
  } | null>(null);
  const [questionFilter, setQuestionFilter] = useState<'all' | 'unsolved' | 'important'>('all');
  const [showFormulaDrawer, setShowFormulaDrawer] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [scratchpadText, setScratchpadText] = useState('');
  const [practiceMode, setPracticeMode] = useState(false);
  const [largeReadingText, setLargeReadingText] = useState(false);
  const scratchpadRef = useRef<HTMLTextAreaElement>(null);

  const scratchpadStorageKey = `vedogic_scratchpad_${classLevel}_${chapter.number}`;

  useEffect(() => {
    setTab(normalizeStudyTab(initialTab));
    setTutorialLessonIdx(initialLessonIndex);
    setSelectedExerciseId(initialExerciseId ?? chapter.exercises[0]?.id ?? '');
    setExpandedSolutions({});
    setRevealedStepsByQuestion({});
    setExpandedHints({});
    setActiveMethodByQuestion({});
    setActiveSubPartByQuestion({});
    setFocusedTutorialFilter(null);
    setQuestionFilter('all');
  }, [classLevel, chapter, initialTab, initialExerciseId, initialLessonIndex]);

  useEffect(() => {
    try {
      setScratchpadText(localStorage.getItem(scratchpadStorageKey) ?? '');
    } catch {
      setScratchpadText('');
    }
  }, [scratchpadStorageKey]);

  const handleUpdateScratchpad = (val: string) => {
    setScratchpadText(val);
    try {
      localStorage.setItem(scratchpadStorageKey, val);
    } catch {
      // Ignore storage errors
    }
  };

  const handleInsertSymbol = (sym: string) => {
    const ta = scratchpadRef.current;
    if (!ta) {
      handleUpdateScratchpad(scratchpadText + sym);
      return;
    }
    const start = ta.selectionStart ?? scratchpadText.length;
    const end = ta.selectionEnd ?? scratchpadText.length;
    const next = scratchpadText.slice(0, start) + sym + scratchpadText.slice(end);
    handleUpdateScratchpad(next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + sym.length, start + sym.length);
    });
  };

  const switchStudyTab = (
    nextTab: 'tutorials' | 'exercises' | 'concepts',
    exId?: string,
  ) => {
    setTab(nextTab);
    if (exId) setSelectedExerciseId(exId);
    onTabChange?.(nextTab, exId);
  };

  const chapterTutorials = useMemo(
    () => getTutorialsForChapter(classLevel, chapter),
    [classLevel, chapter],
  );

  const chapterExamples = useMemo(
    () => getNcertExamplesForChapter(classLevel, chapter),
    [classLevel, chapter],
  );

  const toScopedKey = (qId: string) => `${classLevel}:${qId}`;
  const toSolvedQKey = (qId: string) => `${classLevel}:q:${qId}`;

  const activeExerciseIndex = useMemo(() => {
    const idx = chapter.exercises.findIndex((ex) => ex.id === selectedExerciseId);
    return idx >= 0 ? idx : 0;
  }, [chapter.exercises, selectedExerciseId]);

  const activeExercise = chapter.exercises[activeExerciseIndex] ?? chapter.exercises[0];
  const prevExercise = activeExerciseIndex > 0 ? chapter.exercises[activeExerciseIndex - 1] : null;
  const nextExercise =
    activeExerciseIndex < chapter.exercises.length - 1
      ? chapter.exercises[activeExerciseIndex + 1]
      : null;

  const relatedTutorialIndex = useMemo(() => {
    if (!activeExercise) return 0;
    const found = chapterTutorials.findIndex((tut) =>
      tut.solvableTargets.some((t) => t.exerciseId === activeExercise.id),
    );
    return found >= 0 ? found : 0;
  }, [activeExercise, chapterTutorials]);

  const isTutorialScopeActive = Boolean(
    focusedTutorialFilter &&
      activeExercise &&
      focusedTutorialFilter.exerciseId === activeExercise.id,
  );

  const visibleQuestions = useMemo(() => {
    if (!activeExercise) return [];
    let list = activeExercise.questions;
    if (isTutorialScopeActive && focusedTutorialFilter) {
      const targetNums = new Set(focusedTutorialFilter.questionNumbers);
      const filtered = list.filter((q) => targetNums.has(q.number));
      if (filtered.length > 0) {
        list = filtered;
      }
    }
    if (questionFilter === 'important') {
      return list.filter((q) => importantKeys.includes(toScopedKey(q.id)));
    }
    if (questionFilter === 'unsolved') {
      return list.filter((q) => !solvedKeys.includes(toSolvedQKey(q.id)));
    }
    return list;
  }, [
    activeExercise,
    isTutorialScopeActive,
    focusedTutorialFilter,
    questionFilter,
    importantKeys,
    solvedKeys,
    classLevel,
  ]);

  const chapterMastery = useMemo(() => {
    const total = chapter.exercises.reduce((s, e) => s + e.questions.length, 0);
    const solved = chapter.exercises.reduce(
      (s, e) => s + e.questions.filter((q) => solvedKeys.includes(toSolvedQKey(q.id))).length,
      0,
    );
    const percent = total > 0 ? Math.round((solved / total) * 100) : 0;
    return {total, solved, percent};
  }, [chapter.exercises, solvedKeys, classLevel]);

  const exerciseImportantCount = useMemo(() => {
    if (!activeExercise) return 0;
    return activeExercise.questions.filter((q) => importantKeys.includes(toScopedKey(q.id))).length;
  }, [activeExercise, importantKeys, classLevel]);

  const allExpanded =
    visibleQuestions.length > 0 && visibleQuestions.every((q) => Boolean(expandedSolutions[q.id]));

  const toggleAllSolutions = () => {
    const nextState: Record<string, boolean> = {...expandedSolutions};
    const target = !allExpanded;
    visibleQuestions.forEach((q) => {
      nextState[q.id] = target;
    });
    setExpandedSolutions(nextState);
  };

  const handleTogglePracticeMode = () => {
    const next = !practiceMode;
    setPracticeMode(next);
    if (next) {
      setExpandedSolutions({});
      setRevealedStepsByQuestion({});
      setExpandedHints({});
    }
  };

  const handleToggleSolution = (qId: string) => {
    const isCurrentlyOpen = Boolean(expandedSolutions[qId]);
    setExpandedSolutions((prev) => ({...prev, [qId]: !isCurrentlyOpen}));
    if (!isCurrentlyOpen && practiceMode) {
      setRevealedStepsByQuestion((prev) => ({...prev, [qId]: 1}));
    }
  };

  const handleJumpToSolution = (exerciseId: string, questionId?: string) => {
    switchStudyTab('exercises', exerciseId);
    setFocusedTutorialFilter(null);
    setQuestionFilter('all');
    if (questionId) {
      setExpandedSolutions((prev) => ({...prev, [questionId]: true}));
      setTimeout(() => {
        const el = document.getElementById(`question-${questionId}`);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 60);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleQuickJumpQuestion = (qId: string) => {
    setExpandedSolutions((prev) => ({...prev, [qId]: true}));
    setTimeout(() => {
      const el = document.getElementById(`question-${qId}`);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }, 30);
  };

  const prevChapter = allChapters.find((c) => c.number === chapter.number - 1);
  const nextChapter = allChapters.find((c) => c.number === chapter.number + 1);
  const readingTextClass = largeReadingText
    ? 'text-[17px] leading-[1.8]'
    : 'text-[15px] leading-[1.7]';

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="grid gap-8 lg:grid-cols-[248px_1fr] items-start">
        {/* Sticky Left Outline Rail */}
        <aside className="no-print hidden lg:block sticky top-20 space-y-5">
          <button
            type="button"
            onClick={onBackToChapters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Class {classLevel} Chapters
          </button>

          <div>
            <label
              htmlFor="rail-chapter-jump"
              className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
            >
              Chapter
            </label>
            <select
              id="rail-chapter-jump"
              value={chapter.number}
              onChange={(e) => onSelectChapter(Number(e.target.value), tab)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium text-zinc-900 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {allChapters.map((c) => (
                <option key={c.number} value={c.number}>
                  {String(c.number).padStart(2, '0')}. {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Unified Chapter Outline (Matching Screenshot 4) */}
          <nav
            aria-label="Chapter outline"
            className="space-y-1 border-t border-zinc-200 pt-4 dark:border-zinc-800"
          >
            <div className="mb-2 px-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Study Mode
            </div>

            <button
              type="button"
              onClick={() => {
                switchStudyTab('tutorials');
                setFocusedTutorialFilter(null);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                tab === 'tutorials'
                  ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                <span>Tutorials</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums opacity-75">
                {chapterTutorials.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                switchStudyTab('exercises', activeExercise?.id);
                setFocusedTutorialFilter(null);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                tab === 'exercises'
                  ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>Exercise Solutions</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums opacity-75">
                {chapter.exercises.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                switchStudyTab('concepts');
                setFocusedTutorialFilter(null);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                tab === 'concepts'
                  ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>NCERT Textbook</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setShowFormulaDrawer((s) => {
                  const next = !s;
                  if (next) window.scrollTo({top: 0, behavior: 'smooth'});
                  return next;
                })
              }
              aria-pressed={showFormulaDrawer}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                showFormulaDrawer
                  ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Sigma className="h-3.5 w-3.5 shrink-0" />
                <span>Formula Sheet</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums opacity-75">
                {chapter.formulas.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setShowScratchpad((s) => {
                  const next = !s;
                  if (next) window.scrollTo({top: 0, behavior: 'smooth'});
                  return next;
                })
              }
              aria-pressed={showScratchpad}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                showScratchpad
                  ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <NotebookPen className="h-3.5 w-3.5 shrink-0" />
                <span>Chapter Notes</span>
              </span>
              <span className="font-mono text-[11px] opacity-75">
                {scratchpadText.trim().length > 0 ? 'Saved' : 'Empty'}
              </span>
            </button>

            <div className="pt-3 px-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Exercises
            </div>

            {chapter.exercises.map((ex) => {
              const active = tab === 'exercises' && ex.id === activeExercise?.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    switchStudyTab('exercises', ex.id);
                    setFocusedTutorialFilter(null);
                    setQuestionFilter('all');
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                    active
                      ? 'bg-blue-50 font-semibold text-blue-600 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <span className="truncate">{ex.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    {ex.questions.length} Qs
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Chapter Mastery Progress Card (Matching Screenshot 4) */}
          <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-zinc-600 dark:text-zinc-400">Chapter Mastery</span>
              <span className="font-mono font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
                {chapterMastery.solved}/{chapterMastery.total} ({chapterMastery.percent}%)
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{width: `${chapterMastery.percent}%`}}
              />
            </div>
          </div>
        </aside>

        {/* Main Reading & Solutions Pane */}
        <div className="min-w-0">
          {/* Mobile Back & Chapter Switcher */}
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 lg:hidden">
            <button
              type="button"
              onClick={onBackToChapters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Class {classLevel} Chapters
            </button>
            <select
              aria-label="Switch chapter"
              value={chapter.number}
              onChange={(e) => onSelectChapter(Number(e.target.value), tab)}
              className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              {allChapters.map((c) => (
                <option key={c.number} value={c.number}>
                  Ch {c.number}: {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Editorial Chapter Masthead */}
          <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                Class {classLevel} · Chapter {String(chapter.number).padStart(2, '0')}
              </span>
              <span aria-hidden="true">/</span>
              <span>{chapter.unit}</span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
              {chapter.title}
            </h1>

            <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              <MathText text={chapter.summary} />
            </p>

            <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                Rationalised Edition:{' '}
              </span>
              <MathText text={chapter.rationalisationNote} />
            </p>

            {/* Compact Single-Row Study Mode Switcher */}
            <div
              role="tablist"
              aria-label="Choose how to study this chapter"
              className="no-print mt-5 inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'tutorials'}
                onClick={() => {
                  switchStudyTab('tutorials');
                  setFocusedTutorialFilter(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  tab === 'tutorials'
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                <span>Tutorials ({chapterTutorials.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={tab === 'exercises'}
                onClick={() => {
                  switchStudyTab('exercises', activeExercise?.id);
                  setFocusedTutorialFilter(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  tab === 'exercises'
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Exercise Solutions ({chapter.exercises.reduce((s, e) => s + e.questions.length, 0)})
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={tab === 'concepts'}
                onClick={() => {
                  switchStudyTab('concepts');
                  setFocusedTutorialFilter(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  tab === 'concepts'
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>NCERT Textbook</span>
              </button>

              <span
                aria-hidden="true"
                className="mx-0.5 hidden h-4 w-px bg-zinc-200 sm:block dark:bg-zinc-800"
              />

              <button
                type="button"
                aria-pressed={showFormulaDrawer}
                onClick={() => setShowFormulaDrawer((s) => !s)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  showFormulaDrawer
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Sigma className="h-3.5 w-3.5 shrink-0" />
                <span>Formula Sheet ({chapter.formulas.length})</span>
              </button>

              <button
                type="button"
                aria-pressed={showScratchpad}
                onClick={() => setShowScratchpad((s) => !s)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  showScratchpad
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <NotebookPen className="h-3.5 w-3.5 shrink-0" />
                <span>Chapter Notes</span>
              </button>
            </div>

            {/* Mobile Exercise Switcher Bar */}
            {chapter.exercises.length > 0 && (
              <div className="no-print mt-3 flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1">
                {chapter.exercises.map((ex) => {
                  const active = tab === 'exercises' && ex.id === activeExercise?.id;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => {
                        switchStudyTab('exercises', ex.id);
                        setFocusedTutorialFilter(null);
                        setQuestionFilter('all');
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                      }`}
                    >
                      {ex.label}
                    </button>
                  );
                })}
              </div>
            )}
          </header>

          {/* Collapsible Formula Quick-Sheet */}
          {showFormulaDrawer && (
            <aside className="no-print mt-5 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Formula Quick-Sheet · Chapter {chapter.number}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowFormulaDrawer(false)}
                  aria-label="Close formula sheet"
                  className="rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {chapter.formulas.map((f) => (
                  <div
                    key={f.name}
                    className="rounded-lg border border-zinc-200/80 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                  >
                    <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {f.name}
                    </div>
                    <div className="mt-1.5 overflow-x-auto text-sm text-zinc-900 dark:text-zinc-100">
                      <MathText text={`$${f.expression}$`} />
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          )}

          {/* Collapsible Rough Work Scratchpad */}
          {showScratchpad && (
            <aside className="no-print mt-5 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                <div>
                  <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    Rough Work Scratchpad · Chapter {chapter.number}
                  </h2>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Jot intermediate equations or notes here—saved automatically on this device.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {scratchpadText.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleUpdateScratchpad('')}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300"
                    >
                      <Eraser className="h-3 w-3" />
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowScratchpad(false)}
                    aria-label="Close scratchpad"
                    className="rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1">
                {SCRATCHPAD_SYMBOLS.map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => handleInsertSymbol(sym)}
                    className="inline-flex h-7 min-w-[1.85rem] items-center justify-center rounded border border-zinc-200 bg-zinc-50 px-1.5 font-mono text-xs text-zinc-800 hover:border-blue-500 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {sym}
                  </button>
                ))}
              </div>

              <textarea
                ref={scratchpadRef}
                value={scratchpadText}
                onChange={(e) => handleUpdateScratchpad(e.target.value)}
                rows={4}
                placeholder="Write rough steps, substitutions, or reminders..."
                className="mt-2.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/60 p-3 font-mono text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-100 dark:focus:bg-zinc-950"
              />
            </aside>
          )}

          {/* EXERCISES & STEP-BY-STEP SOLUTIONS VIEW (BYJU'S + TEACHOO INSPIRED) */}
          {tab === 'exercises' && activeExercise && (
            <div className="mt-6">
              {/* Exercise Header & Clean Controls (Matching Screenshot 4) */}
              <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 xl:flex-row xl:items-start xl:justify-between dark:border-zinc-800">
                <div>
                  <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {activeExercise.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                    All {activeExercise.questions.length} Questions: {activeExercise.topicSummary}
                  </p>
                </div>

                {/* Minimal Reader & Study Controls */}
                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePracticeMode}
                    title="Hides solutions and reveals them one step at a time"
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      practiceMode
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {practiceMode ? 'Practice Mode On' : 'Practice Mode'}
                  </button>

                  <div className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                    {(
                      [
                        ['all', 'All'],
                        ['unsolved', 'Unsolved'],
                        [
                          'important',
                          exerciseImportantCount > 0
                            ? `Important (${exerciseImportantCount})`
                            : 'Important',
                        ],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setQuestionFilter(key)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          questionFilter === key
                            ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {!practiceMode && (
                    <button
                      type="button"
                      onClick={toggleAllSolutions}
                      className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
                    >
                      {allExpanded ? 'Collapse All' : 'Expand All'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setLargeReadingText((v) => !v)}
                    aria-label="Toggle reading text size"
                    title="Comfort text size"
                    className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                      largeReadingText
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    <Type className="h-3.5 w-3.5" />
                    {largeReadingText ? 'A+' : 'Aa'}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    aria-label="Print exercise"
                    title="Print"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                  >
                    <Printer className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Teachoo-Style Quick Question-Jump Strip + Tutorial Helper Link */}
              <div className="no-print mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                {visibleQuestions.length > 1 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Quick Jump:
                    </span>
                    {visibleQuestions.map((q) => {
                      const isDone = solvedKeys.includes(toSolvedQKey(q.id));
                      const isImp = importantKeys.includes(toScopedKey(q.id));
                      return (
                        <button
                          key={`jump-${q.id}`}
                          type="button"
                          onClick={() => handleQuickJumpQuestion(q.id)}
                          className={`inline-flex h-7 min-w-[2.1rem] items-center justify-center gap-1 rounded-md border px-2 font-mono text-xs font-medium transition-colors ${
                            isDone
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-zinc-200 bg-white text-zinc-700 hover:border-blue-500 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                          }`}
                        >
                          <span>Q{q.number}</span>
                          {isImp && <Star className="h-2.5 w-2.5 text-amber-500 fill-amber-500" />}
                          {isDone && <Check className="h-2.5 w-2.5" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div />
                )}

                <div className="flex flex-wrap items-center gap-3 shrink-0 pt-0.5">
                  {chapterTutorials.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setTutorialLessonIdx(relatedTutorialIndex);
                        switchStudyTab('tutorials');
                        window.scrollTo({top: 0, behavior: 'smooth'});
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400 whitespace-nowrap"
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      Learn in Tutorial
                    </button>
                  )}
                </div>
              </div>

              {/* Tutorial Practice Target Banner */}
              {isTutorialScopeActive && focusedTutorialFilter && (
                <div className="no-print mt-4 flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/55 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-blue-900/70 dark:bg-blue-950/35">
                  <div className="text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      Practice Target Unlocked:
                    </span>{' '}
                    Showing Q{focusedTutorialFilter.questionNumbers.join(', Q')} mapped to{' '}
                    <span className="font-semibold">{focusedTutorialFilter.tutorialTitle}</span>.
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        switchStudyTab('tutorials');
                        setFocusedTutorialFilter(null);
                        window.scrollTo({top: 0, behavior: 'smooth'});
                      }}
                      className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 whitespace-nowrap"
                    >
                      Back to Tutorials
                    </button>
                    <button
                      type="button"
                      onClick={() => setFocusedTutorialFilter(null)}
                      className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 whitespace-nowrap"
                    >
                      Show Full Exercise ({activeExercise.questions.length})
                    </button>
                  </div>
                </div>
              )}

              {/* Clean Question Cards */}
              <div className="mt-5 space-y-4">
                {visibleQuestions.length === 0 ? (
                  <div className="rounded-xl border border-zinc-200 bg-white px-6 py-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    {questionFilter === 'important'
                      ? 'No questions marked as important in this exercise yet. Click "Mark Important" on any question to save it here.'
                      : questionFilter === 'unsolved'
                      ? 'All questions in this exercise are marked solved.'
                      : 'No questions found in this exercise.'}
                  </div>
                ) : (
                  visibleQuestions.map((q) => {
                    const isSolvedOpen = Boolean(expandedSolutions[q.id]);
                    const isHintOpen = Boolean(expandedHints[q.id]);
                    const isImportant = importantKeys.includes(toScopedKey(q.id));
                    const isSolvedDone = solvedKeys.includes(toSolvedQKey(q.id));
                    const methodChoice = activeMethodByQuestion[q.id] ?? 'primary';
                    const hasAlternate = Boolean(q.alternateSolution);
                    const displayedSteps =
                      hasAlternate && methodChoice === 'alternate'
                        ? q.alternateSolution!.steps
                        : q.steps;
                    const displayedAnswer =
                      hasAlternate && methodChoice === 'alternate' && q.alternateSolution?.answer
                        ? q.alternateSolution.answer
                        : q.answer;
                    const solutionFigureId = q.solutionFigure;
                    const questionParagraphs = q.question.split('\n');

                    const maxRevealed = practiceMode
                      ? Math.min(
                          displayedSteps.length,
                          revealedStepsByQuestion[q.id] ?? 1,
                        )
                      : displayedSteps.length;
                    const visibleSteps = displayedSteps.slice(0, maxRevealed);
                    const hasMoreSteps = practiceMode && maxRevealed < displayedSteps.length;

                    return (
                      <article
                        key={q.id}
                        id={`question-${q.id}`}
                        className={`scroll-mt-20 rounded-xl border bg-white p-5 sm:p-6 transition-colors dark:bg-zinc-900 ${
                          isSolvedOpen
                            ? 'border-blue-300 dark:border-blue-800'
                            : 'border-zinc-200 dark:border-zinc-800'
                        }`}
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex gap-3.5 min-w-0 flex-1">
                            <span className="inline-flex h-7 min-w-[2.4rem] items-center justify-center rounded-md bg-zinc-100 px-2 font-mono text-xs font-semibold tabular-nums text-zinc-700 shrink-0 dark:bg-zinc-800 dark:text-zinc-200">
                              Q{q.number}
                            </span>

                            <div
                              className={`min-w-0 flex-1 ${
                                q.figure ? 'grid gap-5 md:grid-cols-[1fr_250px] items-start' : ''
                              }`}
                            >
                              <div className={`space-y-1.5 ${readingTextClass} text-zinc-950 dark:text-zinc-100`}>
                                {questionParagraphs.map((line, pIdx) => (
                                  <div key={pIdx}>
                                    <MathText text={line} />
                                  </div>
                                ))}
                              </div>

                              {q.figure && <QuestionFigure id={q.figure} variant="question" />}
                            </div>
                          </div>

                          <div className="no-print flex items-center gap-2 shrink-0 sm:ml-3">
                            <button
                              type="button"
                              onClick={() => onToggleSolved(`q:${q.id}`)}
                              aria-pressed={isSolvedDone}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                isSolvedDone
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              {isSolvedDone ? 'Solved' : 'Mark Solved'}
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleImportant(q.id)}
                              aria-pressed={isImportant}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                isImportant
                                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/80 dark:bg-amber-950/50 dark:text-amber-300'
                                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-amber-300 hover:text-amber-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-amber-300'
                              }`}
                            >
                              <Star
                                className="h-3.5 w-3.5"
                                fill={isImportant ? 'currentColor' : 'none'}
                              />
                              {isImportant ? 'Important' : 'Mark Important'}
                            </button>
                          </div>
                        </div>

                        {/* Question Actions */}
                        <div className="no-print mt-4 flex flex-wrap items-center gap-2 sm:pl-12">
                          <button
                            type="button"
                            onClick={() => handleToggleSolution(q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              isSolvedOpen
                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                          >
                            {isSolvedOpen ? (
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

                          {q.hint && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedHints((prev) => ({...prev, [q.id]: !prev[q.id]}))
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 whitespace-nowrap shrink-0"
                            >
                              <HelpCircle className="h-3.5 w-3.5" />
                              {isHintOpen ? 'Hide Hint' : 'Hint'}
                            </button>
                          )}
                        </div>

                        <AnimatePresence initial={false}>
                          {q.hint && isHintOpen && (
                            <motion.div
                              initial={{opacity: 0, height: 0}}
                              animate={{opacity: 1, height: 'auto'}}
                              exit={{opacity: 0, height: 0}}
                              transition={{duration: 0.16}}
                              className="overflow-hidden"
                            >
                              <div className="mt-3.5 sm:ml-12 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300">
                                <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                                  Hint:{' '}
                                </span>
                                <MathText text={q.hint} />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <AnimatePresence initial={false}>
                          {isSolvedOpen && (
                            <motion.div
                              initial={{opacity: 0, height: 0}}
                              animate={{opacity: 1, height: 'auto'}}
                              exit={{opacity: 0, height: 0}}
                              transition={{duration: 0.18}}
                              className="overflow-hidden"
                            >
                              <div className="solution-math mt-6 border-t border-zinc-200 pt-5 sm:ml-12 dark:border-zinc-800">
                                <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                                  <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                    {q.subParts && q.subParts.length > 0
                                      ? `Step-by-Step Solution · ${q.subParts.length} Parts`
                                      : 'Step-by-Step Solution'}
                                  </h3>

                                  {!q.subParts?.length && hasAlternate && (
                                    <div className="no-print flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800/80">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setActiveMethodByQuestion((prev) => ({
                                            ...prev,
                                            [q.id]: 'primary',
                                          }))
                                        }
                                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                          methodChoice === 'primary'
                                            ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-900 dark:text-zinc-50'
                                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                                        }`}
                                      >
                                        Standard NCERT
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setActiveMethodByQuestion((prev) => ({
                                            ...prev,
                                            [q.id]: 'alternate',
                                          }))
                                        }
                                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                          methodChoice === 'alternate'
                                            ? 'bg-blue-600 text-white'
                                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                                        }`}
                                      >
                                        Alternate Method
                                      </button>
                                    </div>
                                  )}
                                </div>

                                {q.subParts && q.subParts.length > 0 ? (
                                  (() => {
                                    const selectedSub = activeSubPartByQuestion[q.id] ?? 'all';
                                    const subEntries =
                                      selectedSub === 'all'
                                        ? q.subParts.map((sub, idx) => ({sub, idx}))
                                        : q.subParts[selectedSub]
                                        ? [{sub: q.subParts[selectedSub], idx: selectedSub}]
                                        : q.subParts.map((sub, idx) => ({sub, idx}));

                                    return (
                                      <div className="space-y-4">
                                        {/* Teachoo-inspired Part Filter Bar */}
                                        <div className="no-print flex flex-wrap items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 p-1.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setActiveSubPartByQuestion((prev) => ({
                                                ...prev,
                                                [q.id]: 'all',
                                              }))
                                            }
                                            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                              selectedSub === 'all'
                                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                                                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                                            }`}
                                          >
                                            All Parts ({q.subParts.length})
                                          </button>
                                          {q.subParts.map((sub, idx) => (
                                            <button
                                              key={`${q.id}-tab-${idx}`}
                                              type="button"
                                              onClick={() =>
                                                setActiveSubPartByQuestion((prev) => ({
                                                  ...prev,
                                                  [q.id]: idx,
                                                }))
                                              }
                                              className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                                selectedSub === idx
                                                  ? 'bg-blue-600 text-white'
                                                  : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
                                              }`}
                                            >
                                              {sub.label}
                                            </button>
                                          ))}
                                        </div>

                                        {solutionFigureId && (
                                          <div className="max-w-sm">
                                            <QuestionFigure id={solutionFigureId} variant="solution" />
                                          </div>
                                        )}

                                        {/* Independent BYJU'S-Style Solution Block per Sub-Part */}
                                        <div className="space-y-4">
                                          {subEntries.map(({sub, idx}) => {
                                            const subKey = `${q.id}::${idx}`;
                                            const subMethod =
                                              activeMethodByQuestion[subKey] ?? 'primary';
                                            const hasSubAlt = Boolean(sub.alternateSolution);
                                            const subSteps =
                                              hasSubAlt && subMethod === 'alternate'
                                                ? sub.alternateSolution!.steps
                                                : sub.steps;
                                            const subAnswer =
                                              hasSubAlt &&
                                              subMethod === 'alternate' &&
                                              sub.alternateSolution?.answer
                                                ? sub.alternateSolution.answer
                                                : sub.answer;

                                            const subMaxRevealed = practiceMode
                                              ? Math.min(
                                                  subSteps.length,
                                                  revealedStepsByQuestion[subKey] ?? 1,
                                                )
                                              : subSteps.length;
                                            const visibleSubSteps = subSteps.slice(0, subMaxRevealed);
                                            const hasMoreSubSteps =
                                              practiceMode && subMaxRevealed < subSteps.length;

                                            return (
                                              <section
                                                key={subKey}
                                                className="rounded-xl border border-zinc-200 bg-zinc-50/45 p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-950/35"
                                              >
                                                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
                                                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                                                    <span className="inline-flex items-center justify-center rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-700 shrink-0 dark:bg-blue-950/60 dark:text-blue-300">
                                                      Part {sub.label}
                                                    </span>
                                                    <div className="min-w-0 flex-1 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                                                      <MathText text={sub.prompt} />
                                                    </div>
                                                  </div>

                                                  {hasSubAlt && (
                                                    <div className="no-print flex items-center gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
                                                      <button
                                                        type="button"
                                                        onClick={() =>
                                                          setActiveMethodByQuestion((prev) => ({
                                                            ...prev,
                                                            [subKey]: 'primary',
                                                          }))
                                                        }
                                                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                                                          subMethod === 'primary'
                                                            ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-900 dark:text-zinc-50'
                                                            : 'text-zinc-600 dark:text-zinc-400'
                                                        }`}
                                                      >
                                                        Standard NCERT
                                                      </button>
                                                      <button
                                                        type="button"
                                                        onClick={() =>
                                                          setActiveMethodByQuestion((prev) => ({
                                                            ...prev,
                                                            [subKey]: 'alternate',
                                                          }))
                                                        }
                                                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                                                          subMethod === 'alternate'
                                                            ? 'bg-blue-600 text-white'
                                                            : 'text-zinc-600 dark:text-zinc-400'
                                                        }`}
                                                      >
                                                        Alternate Method
                                                      </button>
                                                    </div>
                                                  )}
                                                </div>

                                                {hasSubAlt && subMethod === 'alternate' && (
                                                  <div className="mt-3 rounded-lg bg-blue-50/60 px-3.5 py-2.5 text-xs text-zinc-700 dark:bg-blue-950/30 dark:text-zinc-300">
                                                    <div className="font-semibold text-blue-800 dark:text-blue-300">
                                                      <MathText text={sub.alternateSolution!.title} />
                                                    </div>
                                                    {sub.alternateSolution?.whenToUse && (
                                                      <div className="mt-0.5 text-zinc-600 dark:text-zinc-400">
                                                        <MathText text={sub.alternateSolution.whenToUse} />
                                                      </div>
                                                    )}
                                                  </div>
                                                )}

                                                {(sub.given || sub.formulaUsed) &&
                                                  subMethod === 'primary' && (
                                                    <div className="mt-3 space-y-1.5 rounded-lg border border-zinc-200/70 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                                                      {sub.given && (
                                                        <div>
                                                          <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                                                            Given:{' '}
                                                          </span>
                                                          <MathText text={sub.given} />
                                                        </div>
                                                      )}
                                                      {sub.formulaUsed && (
                                                        <div>
                                                          <span className="font-semibold text-blue-700 dark:text-blue-400">
                                                            Formula Used:{' '}
                                                          </span>
                                                          <MathText text={sub.formulaUsed} />
                                                        </div>
                                                      )}
                                                    </div>
                                                  )}

                                                <ol
                                                  className={`mt-3 divide-y divide-zinc-200/70 ${readingTextClass} text-zinc-800 dark:divide-zinc-800 dark:text-zinc-200`}
                                                >
                                                  {visibleSubSteps.map((step, sIdx) => {
                                                    const parsed = parseSolutionStep(step);
                                                    return (
                                                      <li
                                                        key={sIdx}
                                                        className="py-3 first:pt-1 last:pb-1"
                                                      >
                                                        <div className="flex items-baseline gap-2.5">
                                                          <span className="font-mono text-xs font-semibold tabular-nums text-blue-600 shrink-0 dark:text-blue-400">
                                                            Step {sIdx + 1}
                                                          </span>
                                                          {parsed.title && (
                                                            <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                                                              <MathText text={parsed.title} />
                                                            </span>
                                                          )}
                                                        </div>
                                                        <div className="mt-1 min-w-0">
                                                          <MathText text={parsed.body} />
                                                        </div>
                                                      </li>
                                                    );
                                                  })}
                                                </ol>

                                                {hasMoreSubSteps && (
                                                  <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                                                    <button
                                                      type="button"
                                                      onClick={() =>
                                                        setRevealedStepsByQuestion((prev) => ({
                                                          ...prev,
                                                          [subKey]: subMaxRevealed + 1,
                                                        }))
                                                      }
                                                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                                                    >
                                                      Reveal Step {subMaxRevealed + 1} of{' '}
                                                      {subSteps.length}
                                                    </button>
                                                    <button
                                                      type="button"
                                                      onClick={() =>
                                                        setRevealedStepsByQuestion((prev) => ({
                                                          ...prev,
                                                          [subKey]: subSteps.length,
                                                        }))
                                                      }
                                                      className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                                                    >
                                                      Show All Steps
                                                    </button>
                                                  </div>
                                                )}

                                                {!hasMoreSubSteps && (
                                                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50/85 px-3.5 py-2.5 text-sm font-medium text-zinc-900 dark:bg-emerald-950/35 dark:text-zinc-100">
                                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                                    <div className="min-w-0 flex-1">
                                                      <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                                                        Answer {sub.label}:{' '}
                                                      </span>
                                                      <MathText text={subAnswer} />
                                                    </div>
                                                  </div>
                                                )}
                                              </section>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })()
                                ) : (
                                  <>
                                    {hasAlternate && methodChoice === 'alternate' && (
                                      <div className="mb-4 rounded-lg bg-blue-50/60 px-4 py-3 text-xs text-zinc-700 dark:bg-blue-950/30 dark:text-zinc-300">
                                        <div className="font-semibold text-blue-800 dark:text-blue-300">
                                          <MathText text={q.alternateSolution!.title} />
                                        </div>
                                        {q.alternateSolution?.whenToUse && (
                                          <div className="mt-1 text-zinc-600 dark:text-zinc-400">
                                            <MathText text={q.alternateSolution.whenToUse} />
                                          </div>
                                        )}
                                      </div>
                                    )}

                                    {(q.given || q.formulaUsed || q.hint) && methodChoice === 'primary' && (
                                      <div className="mb-4 space-y-2 rounded-lg bg-zinc-50 px-4 py-3.5 text-sm text-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-300">
                                        {q.given && (
                                          <div>
                                            <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                                              Given:{' '}
                                            </span>
                                            <MathText text={q.given} />
                                          </div>
                                        )}
                                        {q.formulaUsed && (
                                          <div>
                                            <span className="font-semibold text-blue-700 dark:text-blue-400">
                                              Formula Used:{' '}
                                            </span>
                                            <MathText text={q.formulaUsed} />
                                          </div>
                                        )}
                                        {!q.given && !q.formulaUsed && q.hint && (
                                          <div>
                                            <span className="font-semibold text-blue-700 dark:text-blue-400">
                                              Concept Clue:{' '}
                                            </span>
                                            <MathText text={q.hint} />
                                          </div>
                                        )}
                                      </div>
                                    )}

                                    <div
                                      className={`${
                                        solutionFigureId
                                          ? 'grid gap-6 lg:grid-cols-[1fr_270px] items-start'
                                          : ''
                                      }`}
                                    >
                                      <ol
                                        className={`divide-y divide-zinc-100 ${readingTextClass} text-zinc-800 dark:divide-zinc-800/80 dark:text-zinc-200`}
                                      >
                                        {visibleSteps.map((step, sIdx) => {
                                          const parsed = parseSolutionStep(step);
                                          return (
                                            <li key={sIdx} className="py-3.5 first:pt-1 last:pb-2">
                                              <div className="flex items-baseline gap-2.5">
                                                <span className="font-mono text-xs font-semibold tabular-nums text-blue-600 shrink-0 dark:text-blue-400">
                                                  Step {sIdx + 1}
                                                </span>
                                                {parsed.title && (
                                                  <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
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

                                      {solutionFigureId && (
                                        <QuestionFigure id={solutionFigureId} variant="solution" />
                                      )}
                                    </div>

                                    {hasMoreSteps && (
                                      <div className="no-print mt-4 flex flex-wrap items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setRevealedStepsByQuestion((prev) => ({
                                              ...prev,
                                              [q.id]: maxRevealed + 1,
                                            }))
                                          }
                                          className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                                        >
                                          Reveal Step {maxRevealed + 1} of {displayedSteps.length}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setRevealedStepsByQuestion((prev) => ({
                                              ...prev,
                                              [q.id]: displayedSteps.length,
                                            }))
                                          }
                                          className="rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                                        >
                                          Show All Steps
                                        </button>
                                      </div>
                                    )}

                                    {!hasMoreSteps && (
                                      <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-emerald-50/75 px-4 py-3 text-sm font-medium text-zinc-900 dark:bg-emerald-950/35 dark:text-zinc-100">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                        <div className="min-w-0 flex-1">
                                          <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                                            Final Answer:{' '}
                                          </span>
                                          <MathText text={displayedAnswer} />
                                        </div>
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </article>
                    );
                  })
                )}
              </div>

              {/* Exercise Navigation Footer */}
              {(prevExercise || nextExercise) && (
                <div className="no-print mt-6 flex items-center justify-between gap-3">
                  {prevExercise ? (
                    <button
                      type="button"
                      onClick={() => {
                        switchStudyTab('exercises', prevExercise.id);
                        setQuestionFilter('all');
                        window.scrollTo({top: 0, behavior: 'smooth'});
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      {prevExercise.label}
                    </button>
                  ) : (
                    <div />
                  )}
                  {nextExercise ? (
                    <button
                      type="button"
                      onClick={() => {
                        switchStudyTab('exercises', nextExercise.id);
                        setQuestionFilter('all');
                        window.scrollTo({top: 0, behavior: 'smooth'});
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      Next: {nextExercise.label}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <div />
                  )}
                </div>
              )}
            </div>
          )}

          {/* GUIDED STEP-BY-STEP TUTORIALS VIEW */}
          {tab === 'tutorials' && (
            <TutorialsView
              classLevel={classLevel}
              chapter={chapter}
              tutorials={chapterTutorials}
              examples={chapterExamples}
              initialLessonIndex={tutorialLessonIdx}
              solvedKeys={solvedKeys}
              largeReadingText={largeReadingText}
              onLessonChange={(idx) => setTutorialLessonIdx(idx)}
              onToggleSolved={onToggleSolved}
              onPracticeTarget={(tutorialTitle, target, questionId) => {
                setFocusedTutorialFilter(
                  questionId
                    ? null
                    : {
                        tutorialTitle,
                        exerciseId: target.exerciseId,
                        questionNumbers: target.questionNumbers,
                      },
                );
                switchStudyTab('exercises', target.exerciseId);
                setQuestionFilter('all');
                if (questionId) {
                  setTimeout(() => {
                    const el = document.getElementById(`question-${questionId}`);
                    if (el) {
                      el.scrollIntoView({behavior: 'smooth', block: 'start'});
                    }
                  }, 60);
                } else {
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }
              }}
              onOpenFullExercises={() => {
                setFocusedTutorialFilter(null);
                switchStudyTab('exercises', chapter.exercises[0]?.id ?? '');
                setQuestionFilter('all');
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
            />
          )}

          {/* NCERT TEXTBOOK PAGES, ANSWERS & OFFICIAL PDF VIEW */}
          {tab === 'concepts' && (
            <NcertBookReader
              classLevel={classLevel}
              chapter={chapter}
              importantKeys={importantKeys}
              largeReadingText={largeReadingText}
              onToggleImportant={onToggleImportant}
              onJumpToSolution={handleJumpToSolution}
            />
          )}

          {/* Prev / Next Chapter Footer */}
          <div className="no-print mt-10 flex items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.number, tab)}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span className="truncate max-w-[180px] sm:max-w-xs">
                  Ch. {prevChapter.number}: {prevChapter.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.number, tab)}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <span className="truncate max-w-[180px] sm:max-w-xs">
                  Ch. {nextChapter.number}: {nextChapter.title}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
