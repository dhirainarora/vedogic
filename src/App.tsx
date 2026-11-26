import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  Printer,
  Search,
  Star,
} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import {ChapterWorkspace} from './components/ChapterWorkspace';
import {Header} from './components/Header';
import {MathText} from './components/MathText';
import {SearchPalette} from './components/SearchPalette';
import {SyllabusView} from './components/SyllabusView';
import {CLASS_CATALOGS} from './data/curriculumMeta';
import {MATHS_CHAPTERS_BY_CLASS} from './data/mathsByClass';
import type {ClassLevel} from './types/ncert';

type ActiveView = 'catalog' | 'chapter' | 'syllabus' | 'important';

const STORAGE_IMPORTANT = 'vedogic_important_v1';
const STORAGE_THEME = 'vedogic_theme_v1';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('catalog');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>('11');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [chapterTab, setChapterTab] = useState<'tutorials' | 'exercises' | 'concepts'>('exercises');
  const [chapterExerciseId, setChapterExerciseId] = useState<string | undefined>(undefined);
  const [unitFilter, setUnitFilter] = useState<string>('All');
  const [importantClassFilter, setImportantClassFilter] = useState<'all' | ClassLevel>('all');
  const [revealedImportantAnswers, setRevealedImportantAnswers] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [comingSoonNotice, setComingSoonNotice] = useState<string | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME) === 'dark';
    } catch {
      return false;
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

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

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

  const filteredChapters = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return currentChapters.filter((ch) => {
      const matchesUnit = unitFilter === 'All' || ch.unit === unitFilter;
      if (!matchesUnit) return false;
      if (!query) return true;
      return (
        ch.title.toLowerCase().includes(query) ||
        ch.summary.toLowerCase().includes(query) ||
        ch.unit.toLowerCase().includes(query) ||
        `chapter ${ch.number}`.includes(query)
      );
    });
  }, [currentChapters, unitFilter, searchQuery]);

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

  const handleSelectClass = (level: ClassLevel) => {
    setSelectedClass(level);
    setUnitFilter('All');
    setSearchQuery('');
    setActiveView('catalog');
    setComingSoonNotice(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenChapter = (
    classLevel: ClassLevel,
    chapterNumber: number,
    tab: 'tutorials' | 'exercises' | 'concepts' = 'exercises',
    exerciseId?: string,
  ) => {
    const ch =
      MATHS_CHAPTERS_BY_CLASS[classLevel].find((c) => c.number === chapterNumber) ??
      MATHS_CHAPTERS_BY_CLASS[classLevel][0];
    setSelectedClass(classLevel);
    setSelectedChapterNum(ch.number);
    setChapterTab(tab);
    setChapterExerciseId(exerciseId);
    setActiveView('chapter');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      <Header
        activeView={activeView}
        selectedClass={selectedClass}
        importantCount={importantItems.length}
        isDark={isDark}
        onSelectClass={handleSelectClass}
        onOpenSyllabus={() => {
          setActiveView('syllabus');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onOpenImportant={() => {
          setActiveView('important');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleTheme={() => setIsDark((d) => !d)}
        onGoHome={() => {
          setActiveView('catalog');
          setComingSoonNotice(null);
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
      />

      <SearchPalette
        isOpen={isSearchOpen}
        chaptersByClass={MATHS_CHAPTERS_BY_CLASS}
        activeClass={selectedClass}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={(lvl, chNum, tab, exId) => handleOpenChapter(lvl, chNum, tab, exId)}
      />

      <main className="flex-1">
        {activeView === 'chapter' && (
          <ChapterWorkspace
            classLevel={selectedClass}
            chapter={activeChapter}
            allChapters={currentChapters}
            initialTab={chapterTab}
            initialExerciseId={chapterExerciseId}
            importantKeys={importantKeys}
            onToggleImportant={(qId) => toggleImportant(selectedClass, qId)}
            onSelectChapter={(num, tab, exId) =>
              handleOpenChapter(selectedClass, num, tab ?? 'exercises', exId)
            }
            onBackToChapters={() => {
              setActiveView('catalog');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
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
          <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
            <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
              <div>
                <button
                  type="button"
                  onClick={() => setActiveView('catalog')}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  ← Back to Class {selectedClass} Mathematics
                </button>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Important Questions
                </h1>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Questions you starred across Classes 9 to 12 for focused exam revision.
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
            {/* Step 1: Clean Intro */}
            <section className="flex flex-col gap-5 border-b border-zinc-200 pb-7 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-800">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span>Latest Rationalised NCERT</span>
                  <span aria-hidden="true">·</span>
                  <span>Class {selectedClass}</span>
                </div>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance">
                  Clean NCERT textbooks and step-by-step solutions.
                </h1>
                <p className="mt-2.5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Select your class above, pick a subject, and read textbook notes or solve exercise questions without clutter or ads.
                </p>
              </div>
            </section>

            {/* Step 2: Subjects Grid */}
            <section className="mt-8">
              <div>
                <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                  {currentCatalog.title} Subjects
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {currentCatalog.subtitle}
                </p>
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
                          ? 'border-blue-600 bg-white shadow-2xs dark:border-blue-500 dark:bg-zinc-900'
                          : 'border-zinc-200 bg-white/70 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-900'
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
                        <span className="text-zinc-500 dark:text-zinc-400">
                          {subj.chapterCountLabel}
                        </span>
                        {isAvailable ? (
                          <span className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400">
                            Open Chapters
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        ) : (
                          <span className="text-zinc-400 dark:text-zinc-500">Coming Soon</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Selected Class Mathematics Chapter Directory */}
            <section
              id="maths-chapters"
              className="mt-12 border-t border-zinc-200 pt-10 dark:border-zinc-800"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="text-blue-600 dark:text-blue-400">
                      Class {selectedClass} · Mathematics
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Latest Rationalised Edition ({currentChapters.length} Chapters)</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    Chapters, Textbook & Exercise Solutions
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-full sm:w-56">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter chapters..."
                      aria-label="Filter chapters"
                      className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveView('important')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
                  >
                    <Star
                      className={`h-4 w-4 ${
                        importantItems.length > 0 ? 'text-amber-500 fill-amber-500' : ''
                      }`}
                    />
                    Important ({importantItems.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveView('syllabus')}
                    className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
                  >
                    Rationalised Syllabus
                  </button>
                </div>
              </div>

              {/* Dynamic Unit Filter Tabs */}
              <div className="mt-6 flex flex-wrap items-center gap-1.5">
                {dynamicUnits.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setUnitFilter(unit)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      unitFilter === unit
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>

              {/* Clean Chapter List */}
              <div className="mt-6 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
                {filteredChapters.length === 0 ? (
                  <div className="px-6 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                    No chapters match "{searchQuery}".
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
                                {ch.exercises.map((e) => e.label).join(', ')}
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
                                handleOpenChapter(selectedClass, ch.number, 'exercises')
                              }
                              className="mt-1 text-left font-display text-lg font-semibold text-zinc-950 transition-colors hover:text-blue-600 dark:text-zinc-50 dark:hover:text-blue-400"
                            >
                              {ch.title}
                            </button>
                            <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                              {ch.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-2 shrink-0 pl-8 sm:pl-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenChapter(selectedClass, ch.number, 'tutorials')
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/60 whitespace-nowrap shrink-0"
                          >
                            <GraduationCap className="h-3.5 w-3.5" />
                            Tutorials
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenChapter(selectedClass, ch.number, 'concepts')
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 whitespace-nowrap shrink-0"
                          >
                            NCERT Textbook
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenChapter(selectedClass, ch.number, 'exercises')
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            Solutions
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
              onClick={() => setActiveView('syllabus')}
              className="hover:text-zinc-950 dark:hover:text-zinc-200"
            >
              Rationalised Syllabus
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
