import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Printer,
  Search,
  Star,
} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import {ChapterQuickPreviewModal} from './components/ChapterQuickPreviewModal';
import {ChapterWorkspace} from './components/ChapterWorkspace';
import {FormulaVaultView} from './components/FormulaVaultView';
import {Header, type TopNavKey} from './components/Header';
import {MathText} from './components/MathText';
import {SearchPalette} from './components/SearchPalette';
import {SyllabusView} from './components/SyllabusView';
import {TutorialsHubView} from './components/TutorialsHubView';
import {CLASS_CATALOGS} from './data/curriculumMeta';
import {MATHS_CHAPTERS_BY_CLASS} from './data/mathsByClass';
import type {ChapterData, ClassLevel, StudyTab, ThemeMode} from './types/ncert';

const STORAGE_IMPORTANT = 'vedogic_important_v1';
const STORAGE_SOLVED = 'vedogic_solved_v1';
const STORAGE_THEME = 'vedogic_theme_v3';
const LEGACY_STORAGE_THEME = 'vedogic_theme_v1';

export default function App() {
  const [activeView, setActiveView] = useState<TopNavKey>('catalog');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>('11');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [chapterTab, setChapterTab] = useState<StudyTab>('tutorials');
  const [chapterExerciseId, setChapterExerciseId] = useState<string | undefined>(undefined);
  const [chapterLessonIdx, setChapterLessonIdx] = useState<number>(0);
  const [unitFilter, setUnitFilter] = useState<string>('All');
  const [progressFilter, setProgressFilter] = useState<
    'all' | 'in_progress' | 'completed' | 'not_started'
  >('all');
  const [importantClassFilter, setImportantClassFilter] = useState<'all' | ClassLevel>('all');
  const [revealedImportantAnswers, setRevealedImportantAnswers] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [previewChapter, setPreviewChapter] = useState<ChapterData | null>(null);
  const [comingSoonNotice, setComingSoonNotice] = useState<string | null>(null);

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const savedV3 = localStorage.getItem(STORAGE_THEME);
      if (savedV3 === 'light' || savedV3 === 'paper' || savedV3 === 'dark') {
        return savedV3;
      }
      const legacy = localStorage.getItem(LEGACY_STORAGE_THEME);
      if (legacy === 'dark') return 'dark';
      return 'light';
    } catch {
      return 'light';
    }
  });

  const [importantKeys, setImportantKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_IMPORTANT);
      if (saved) return JSON.parse(saved) as string[];
      const prevV2 = localStorage.getItem('vedogic_bookmarks_v2');
      if (prevV2) return JSON.parse(prevV2) as string[];
      const legacy = localStorage.getItem('vedogic_bookmarks_v1');
      if (legacy) {
        const arr = JSON.parse(legacy) as string[];
        return arr.map((id) => (id.includes(':') ? id : `11:${id}`));
      }
      return [];
    } catch {
      return [];
    }
  });

  const [solvedKeys, setSolvedKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SOLVED);
      if (saved) return JSON.parse(saved) as string[];
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-paper');
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else if (themeMode === 'paper') {
      root.classList.add('theme-paper');
    }
    try {
      localStorage.setItem(STORAGE_THEME, themeMode);
    } catch {
      // Ignore storage errors
    }
  }, [themeMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cycleTheme = () => {
    setThemeMode((prev) =>
      prev === 'light' ? 'paper' : prev === 'paper' ? 'dark' : 'light',
    );
  };

  const toggleImportant = (classLevel: ClassLevel, questionId: string) => {
    const scoped = `${classLevel}:${questionId}`;
    setImportantKeys((prev) => {
      const next = prev.includes(scoped)
        ? prev.filter((id) => id !== scoped)
        : [...prev, scoped];
      try {
        localStorage.setItem(STORAGE_IMPORTANT, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleSolved = (classLevel: ClassLevel, itemKey: string) => {
    const scoped = `${classLevel}:${itemKey}`;
    setSolvedKeys((prev) => {
      const next = prev.includes(scoped)
        ? prev.filter((id) => id !== scoped)
        : [...prev, scoped];
      try {
        localStorage.setItem(STORAGE_SOLVED, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const currentCatalog = CLASS_CATALOGS[selectedClass];
  const currentChapters = MATHS_CHAPTERS_BY_CLASS[selectedClass];

  const dynamicUnits = useMemo(() => {
    const seen = new Set<string>();
    for (const ch of currentChapters) {
      seen.add(ch.unit);
    }
    return ['All', ...Array.from(seen)];
  }, [currentChapters]);

  const activeChapter = useMemo(
    () =>
      currentChapters.find((c) => c.number === selectedChapterNum) ?? currentChapters[0],
    [currentChapters, selectedChapterNum],
  );

  const classStats = useMemo(() => {
    let totalQuestions = 0;
    let solvedQuestions = 0;
    for (const ch of currentChapters) {
      for (const ex of ch.exercises) {
        totalQuestions += ex.questions.length;
        solvedQuestions += ex.questions.filter((q) =>
          solvedKeys.includes(`${selectedClass}:q:${q.id}`),
        ).length;
      }
    }
    return {totalQuestions, solvedQuestions};
  }, [currentChapters, selectedClass, solvedKeys]);

  const filteredChapters = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return currentChapters.filter((ch) => {
      const matchesUnit = unitFilter === 'All' || ch.unit === unitFilter;
      if (!matchesUnit) return false;

      if (progressFilter !== 'all') {
        const totalQ = ch.exercises.reduce((s, e) => s + e.questions.length, 0);
        const solvedQ = ch.exercises.reduce(
          (s, e) =>
            s +
            e.questions.filter((q) => solvedKeys.includes(`${selectedClass}:q:${q.id}`)).length,
          0,
        );
        if (progressFilter === 'completed' && (totalQ === 0 || solvedQ < totalQ)) return false;
        if (progressFilter === 'in_progress' && (solvedQ === 0 || solvedQ >= totalQ)) return false;
        if (progressFilter === 'not_started' && solvedQ > 0) return false;
      }

      if (!query) return true;
      return (
        ch.title.toLowerCase().includes(query) ||
        ch.summary.toLowerCase().includes(query) ||
        ch.unit.toLowerCase().includes(query) ||
        `chapter ${ch.number}`.includes(query)
      );
    });
  }, [currentChapters, unitFilter, progressFilter, solvedKeys, selectedClass, searchQuery]);

  const importantItems = useMemo(() => {
    const items: {
      classLevel: ClassLevel;
      chapterNumber: number;
      chapterTitle: string;
      exerciseId: string;
      exerciseLabel: string;
      questionId: string;
      number: string;
      question: string;
      answer: string;
    }[] = [];
    for (const lvl of ['9', '10', '11', '12'] as const) {
      for (const ch of MATHS_CHAPTERS_BY_CLASS[lvl]) {
        for (const ex of ch.exercises) {
          for (const q of ex.questions) {
            if (importantKeys.includes(`${lvl}:${q.id}`)) {
              items.push({
                classLevel: lvl,
                chapterNumber: ch.number,
                chapterTitle: ch.title,
                exerciseId: ex.id,
                exerciseLabel: ex.label,
                questionId: q.id,
                number: q.number,
                question: q.question,
                answer: q.answer,
              });
            }
          }
        }
      }
    }
    return items;
  }, [importantKeys]);

  const filteredImportantItems = useMemo(
    () =>
      importantClassFilter === 'all'
        ? importantItems
        : importantItems.filter((item) => item.classLevel === importantClassFilter),
    [importantItems, importantClassFilter],
  );

  const handleSelectClass = (level: ClassLevel, stayInView = false) => {
    setSelectedClass(level);
    setUnitFilter('All');
    setProgressFilter('all');
    setSearchQuery('');
    setPreviewChapter(null);
    setComingSoonNotice(null);
    if (!stayInView) {
      setActiveView('catalog');
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleOpenChapter = (
    classLevel: ClassLevel,
    chapterNumber: number,
    tab: StudyTab = 'tutorials',
    exerciseId?: string,
    lessonIndex = 0,
  ) => {
    const ch =
      MATHS_CHAPTERS_BY_CLASS[classLevel].find((c) => c.number === chapterNumber) ??
      MATHS_CHAPTERS_BY_CLASS[classLevel][0];
    setSelectedClass(classLevel);
    setSelectedChapterNum(ch.number);
    setChapterTab(tab === 'examples' ? 'tutorials' : tab);
    setChapterExerciseId(exerciseId);
    setChapterLessonIdx(lessonIndex);
    setActiveView('chapter');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavigateView = (
    view: 'catalog' | 'tutorials-hub' | 'formulas' | 'important',
  ) => {
    setActiveView(view);
    setComingSoonNotice(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen overflow-x-hidden flex flex-col bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      <Header
        activeView={activeView}
        importantCount={importantItems.length}
        themeMode={themeMode}
        onNavigateView={handleNavigateView}
        onOpenSearch={() => setIsSearchOpen(true)}
        onCycleTheme={cycleTheme}
        onGoHome={() => handleNavigateView('catalog')}
      />

      {/* Mobile Primary Nav Strip (non-sticky so sticky header stays compact) */}
      <nav
        aria-label="Mobile sections"
        className="no-print flex md:hidden items-center gap-1.5 overflow-x-auto border-b border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950"
      >
        {(
          [
            {id: 'catalog', label: 'Subjects'},
            {id: 'tutorials-hub', label: 'Tutorials'},
            {id: 'formulas', label: 'Formula Vault'},
            {
              id: 'important',
              label:
                importantItems.length > 0
                  ? `Revision (${importantItems.length})`
                  : 'Revision',
            },
          ] as const
        ).map((item) => {
          const active =
            activeView === item.id ||
            (item.id === 'catalog' && activeView === 'chapter');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigateView(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <SearchPalette
        isOpen={isSearchOpen}
        chaptersByClass={MATHS_CHAPTERS_BY_CLASS}
        activeClass={selectedClass}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={(lvl, chNum, tab, exId) => handleOpenChapter(lvl, chNum, tab, exId)}
      />

      <ChapterQuickPreviewModal
        chapter={previewChapter}
        classLevel={selectedClass}
        onClose={() => setPreviewChapter(null)}
        onOpenChapter={(tab, exId) => {
          if (previewChapter) {
            handleOpenChapter(selectedClass, previewChapter.number, tab, exId);
          }
        }}
      />

      <main className="flex-1">
        {activeView === 'chapter' && (
          <ChapterWorkspace
            classLevel={selectedClass}
            chapter={activeChapter}
            allChapters={currentChapters}
            initialTab={chapterTab}
            initialExerciseId={chapterExerciseId}
            initialLessonIndex={chapterLessonIdx}
            importantKeys={importantKeys}
            solvedKeys={solvedKeys}
            onToggleImportant={(qId) => toggleImportant(selectedClass, qId)}
            onToggleSolved={(itemKey) => toggleSolved(selectedClass, itemKey)}
            onSelectChapter={(num, tab, exId) =>
              handleOpenChapter(selectedClass, num, tab ?? 'tutorials', exId)
            }
            onTabChange={(nextTab, exId) => {
              setChapterTab(nextTab);
              setChapterExerciseId(exId);
            }}
            onBackToChapters={() => {
              setActiveView('catalog');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
          />
        )}

        {activeView === 'tutorials-hub' && (
          <TutorialsHubView
            selectedClass={selectedClass}
            solvedKeys={solvedKeys}
            onSelectClass={(lvl) => handleSelectClass(lvl, true)}
            onOpenChapter={handleOpenChapter}
          />
        )}

        {activeView === 'formulas' && (
          <FormulaVaultView
            selectedClass={selectedClass}
            onSelectClass={(lvl) => handleSelectClass(lvl, true)}
            onOpenChapter={handleOpenChapter}
          />
        )}

        {activeView === 'syllabus' && (
          <SyllabusView
            initialClass={selectedClass}
            onBackToCatalog={(lvl) => {
              setSelectedClass(lvl);
              setActiveView('catalog');
            }}
          />
        )}

        {activeView === 'important' && (
          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="text-amber-600 dark:text-amber-400">Revision Hub</span>
                  <span aria-hidden="true">·</span>
                  <span>Classes 9 to 12</span>
                </div>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Revision & Starred Questions
                </h1>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Track your solved questions across Classes 9 to 12 and revise starred questions before tests.
                </p>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-0.5 rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                  {(['all', '9', '10', '11', '12'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setImportantClassFilter(lvl)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        importantClassFilter === lvl
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {lvl === 'all' ? 'All Classes' : `Class ${lvl}`}
                    </button>
                  ))}
                </div>

                {filteredImportantItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print List
                  </button>
                )}
              </div>
            </div>

            {/* Class-by-class progress strip */}
            <div className="no-print mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {(['9', '10', '11', '12'] as const).map((lvl) => {
                const chs = MATHS_CHAPTERS_BY_CLASS[lvl];
                const totalQ = chs.reduce(
                  (s, ch) => s + ch.exercises.reduce((es, e) => es + e.questions.length, 0),
                  0,
                );
                const solvedQ = chs.reduce(
                  (s, ch) =>
                    s +
                    ch.exercises.reduce(
                      (es, e) =>
                        es +
                        e.questions.filter((q) =>
                          solvedKeys.includes(`${lvl}:q:${q.id}`),
                        ).length,
                      0,
                    ),
                  0,
                );
                const pct = totalQ > 0 ? Math.round((solvedQ / totalQ) * 100) : 0;

                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleSelectClass(lvl)}
                    className="rounded-xl border border-zinc-200 bg-white p-4 text-left transition-colors hover:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <span>Class {lvl}</span>
                      <span className="font-mono tabular-nums">{pct}%</span>
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
                      {solvedQ}/{totalQ} solved
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all"
                        style={{width: `${pct}%`}}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {filteredImportantItems.length === 0 ? (
                <div className="px-6 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  {importantItems.length === 0
                    ? 'No important questions marked yet. Open any chapter exercise and click "Mark Important" on questions you want to revise later.'
                    : `No important questions marked in Class ${importantClassFilter} yet.`}
                </div>
              ) : (
                filteredImportantItems.map((item) => {
                  const key = `${item.classLevel}:${item.questionId}`;
                  const ansVisible = Boolean(revealedImportantAnswers[key]);
                  return (
                    <div
                      key={`${item.classLevel}-${item.questionId}`}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 shrink-0" />
                          <span>
                            Class {item.classLevel} · Ch. {item.chapterNumber}: {item.chapterTitle} · {item.exerciseLabel} · Q{item.number}
                          </span>
                        </div>
                        <div className="mt-2 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                          <MathText text={item.question} />
                        </div>
                        {ansVisible && (
                          <div className="mt-2.5 inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                            Answer: <MathText text={item.answer} />
                          </div>
                        )}
                      </div>
                      <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedImportantAnswers((prev) => ({
                              ...prev,
                              [key]: !prev[key],
                            }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap"
                        >
                          {ansVisible ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" />
                              Hide Answer
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" />
                              Check Answer
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenChapter(
                              item.classLevel,
                              item.chapterNumber,
                              'exercises',
                              item.exerciseId,
                            )
                          }
                          className="rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap"
                        >
                          Full Solution
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleImportant(item.classLevel, item.questionId)}
                          className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-zinc-100"
                        >
                          Unmark
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}

        {activeView === 'catalog' && (
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            {/* Clean Editorial Hero — No visual card, no Resume/Formula Vault/Examples clutter */}
            <section className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span>Latest Rationalised NCERT</span>
                  <span aria-hidden="true">·</span>
                  <span>Classes 9 to 12</span>
                  <span aria-hidden="true">·</span>
                  <span>53 Maths Chapters Ready</span>
                </div>

                <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.08] dark:text-zinc-50 text-balance">
                  NCERT textbooks, guided tutorials, and clear solutions.
                </h1>

                <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Select your class, understand every concept through step-by-step tutorials, and practice every exercise without ads or clutter.
                </p>

                {/* Inline Choose Class Selector */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Choose Class:
                  </span>
                  <div
                    role="group"
                    aria-label="Choose Class"
                    className="inline-flex flex-wrap items-center rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    {(['9', '10', '11', '12'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleSelectClass(lvl)}
                        className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          selectedClass === lvl
                            ? 'bg-blue-600 text-white'
                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        Class {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Subjects Grid */}
            <section className="mt-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                    {currentCatalog.title} Subjects
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {currentCatalog.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => handleNavigateView('tutorials-hub')}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Guided Tutorials →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigateView('formulas')}
                    className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    Formula Vault →
                  </button>
                </div>
              </div>

              {comingSoonNotice && (
                <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <span>{comingSoonNotice}</span>
                  <button
                    type="button"
                    onClick={() => setComingSoonNotice(null)}
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {currentCatalog.subjects.map((subj) => {
                  const isAvailable = subj.status === 'available';
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => {
                        if (isAvailable) {
                          const el = document.getElementById('maths-chapters');
                          el?.scrollIntoView({behavior: 'smooth'});
                        } else {
                          setComingSoonNotice(
                            `Class ${selectedClass} ${subj.name} (${subj.editionNote}) is coming soon. Mathematics for Classes 9, 10, 11, and 12 is fully available now.`,
                          );
                        }
                      }}
                      className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                        isAvailable
                          ? 'border-blue-600 bg-white dark:border-blue-500 dark:bg-zinc-900'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-zinc-500 dark:text-zinc-400">
                            {subj.code}
                          </span>
                          {isAvailable ? (
                            <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Available
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-zinc-500 dark:text-zinc-400">
                              <Clock className="h-3.5 w-3.5" />
                              Coming Soon
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                          {subj.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {subj.editionNote}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs dark:border-zinc-800">
                        <span className="font-mono text-zinc-500 dark:text-zinc-400">
                          {subj.chapterCountLabel}
                        </span>
                        {isAvailable ? (
                          <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400">
                            Open Chapters
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        ) : (
                          <span className="font-medium text-zinc-500 dark:text-zinc-400">
                            Preview Scope
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Selected Class Mathematics Chapter Directory (Matching Screenshot 3) */}
            <section
              id="maths-chapters"
              className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="text-blue-600 dark:text-blue-400">
                      Class {selectedClass} · Mathematics
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {currentChapters.length} Chapters
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {classStats.solvedQuestions}/{classStats.totalQuestions} Solved
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    Chapters, Tutorials & Step-by-Step Solutions
                  </h2>
                </div>

                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Filter Class ${selectedClass} chapters...`}
                    aria-label={`Filter Class ${selectedClass} chapters`}
                    className="w-full rounded-xl border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              {/* Dynamic Unit Filter Chips + Right Progress Filter */}
              <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {dynamicUnits.map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => setUnitFilter(unit)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        unitFilter === unit
                          ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {unit}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Filter chapters by completion status"
                  className="inline-flex items-center self-start rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900 lg:self-auto"
                >
                  {(
                    [
                      ['all', 'All'],
                      ['in_progress', 'In Progress'],
                      ['completed', 'Completed'],
                      ['not_started', 'Not Started'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProgressFilter(key)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        progressFilter === key
                          ? 'bg-blue-600 text-white'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Chapter List — Single Open Chapter CTA per row */}
              <div className="mt-5 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white overflow-hidden dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
                {filteredChapters.length === 0 ? (
                  <div className="px-6 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                    {searchQuery.trim()
                      ? `No chapters match "${searchQuery}".`
                      : 'No chapters match this filter yet.'}
                  </div>
                ) : (
                  filteredChapters.map((ch) => {
                    const impQ = ch.exercises.reduce(
                      (s, e) =>
                        s +
                        e.questions.filter((q) =>
                          importantKeys.includes(`${selectedClass}:${q.id}`),
                        ).length,
                      0,
                    );
                    const totalQ = ch.exercises.reduce((s, e) => s + e.questions.length, 0);
                    const solvedQ = ch.exercises.reduce(
                      (s, e) =>
                        s +
                        e.questions.filter((q) =>
                          solvedKeys.includes(`${selectedClass}:q:${q.id}`),
                        ).length,
                      0,
                    );

                    return (
                      <div
                        key={`${selectedClass}-${ch.slug}`}
                        className="flex flex-col gap-4 p-5 transition-colors hover:bg-zinc-50/70 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:hover:bg-zinc-800/40"
                      >
                        <div className="flex items-start gap-4 min-w-0 flex-1">
                          <span className="font-mono text-sm font-semibold tabular-nums text-blue-600 dark:text-blue-400 pt-1 shrink-0">
                            {String(ch.number).padStart(2, '0')}.
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                              <span>{ch.unit}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {ch.exercises.length}{' '}
                                {ch.exercises.length === 1 ? 'exercise' : 'exercises'} ({totalQ} Qs)
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {solvedQ}/{totalQ} solved
                              </span>
                              {impQ > 0 && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400">
                                    <Star className="h-3 w-3 fill-current" />
                                    {impQ} important
                                  </span>
                                </>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenChapter(selectedClass, ch.number, 'tutorials')
                              }
                              className="mt-1 text-left font-display text-lg font-semibold text-zinc-950 transition-colors hover:text-blue-600 dark:text-zinc-50 dark:hover:text-blue-400"
                            >
                              {ch.title}
                            </button>
                            <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                              <MathText text={ch.summary} />
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-2 shrink-0 pl-8 sm:pl-0">
                          <button
                            type="button"
                            onClick={() => setPreviewChapter(ch)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-blue-400 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Quick Preview
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenChapter(selectedClass, ch.number, 'tutorials')
                            }
                            className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            Open Chapter
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="no-print border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-zinc-400">
          <div>Vedogic · Latest Rationalised NCERT Maths (Classes 9–12) & Step-by-Step Solutions</div>
          <div className="flex flex-wrap items-center gap-5">
            {(['9', '10', '11', '12'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelectClass(lvl)}
                className="hover:text-zinc-950 dark:hover:text-zinc-200"
              >
                Class {lvl} Maths
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavigateView('tutorials-hub')}
              className="hover:text-zinc-950 dark:hover:text-zinc-200"
            >
              Tutorials
            </button>
            <button
              type="button"
              onClick={() => handleNavigateView('formulas')}
              className="hover:text-zinc-950 dark:hover:text-zinc-200"
            >
              Formula Vault
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
