import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import type {
  ChapterData,
  ClassLevel,
  QuestionItem,
  TutorialModule,
  TutorialTarget,
} from '../types/ncert';
import {InteractiveVisualizer} from './InteractiveVisualizer';
import {MathText} from './MathText';
import {QuestionFigure} from './QuestionFigure';

interface TutorialsViewProps {
  classLevel: ClassLevel;
  chapter: ChapterData;
  tutorials: TutorialModule[];
  largeReadingText: boolean;
  onPracticeTarget: (tutorialTitle: string, target: TutorialTarget, questionId?: string) => void;
  onOpenFullExercises: () => void;
}

interface MappedPracticeItem {
  target: TutorialTarget;
  exerciseLabel: string;
  exerciseId: string;
  question: QuestionItem;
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

export const TutorialsView: React.FC<TutorialsViewProps> = ({
  classLevel,
  chapter,
  tutorials,
  largeReadingText,
  onPracticeTarget,
  onOpenFullExercises,
}) => {
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [showVisual, setShowVisual] = useState(false);

  // Walkthrough step state per tutorial id (starts with 1 step visible or all toggled)
  const [walkthroughStepByTut, setWalkthroughStepByTut] = useState<Record<string, number>>({});
  // Quick Check selected option per tutorial id
  const [quickCheckChoiceByTut, setQuickCheckChoiceByTut] = useState<Record<string, number | null>>({});

  // In-tutorial Practice Desk state
  const [selectedPracticeIdxByTut, setSelectedPracticeIdxByTut] = useState<Record<string, number>>({});
  const [practiceSubPartIdx, setPracticeSubPartIdx] = useState<Record<string, number>>({});
  const [practiceRevealedSteps, setPracticeRevealedSteps] = useState<Record<string, number>>({});
  const [practiceShowHint, setPracticeShowHint] = useState<Record<string, boolean>>({});
  const [solvedPracticeKeys, setSolvedPracticeKeys] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveLessonIdx(0);
    setShowVisual(false);
    setWalkthroughStepByTut({});
    setQuickCheckChoiceByTut({});
    setSelectedPracticeIdxByTut({});
    setPracticeSubPartIdx({});
    setPracticeRevealedSteps({});
    setPracticeShowHint({});
    setSolvedPracticeKeys({});
  }, [classLevel, chapter.number]);

  const activeTutorial = tutorials[activeLessonIdx] ?? tutorials[0];

  const mappedQuestionsByTarget = useMemo(() => {
    if (!activeTutorial) return {flat: [] as MappedPracticeItem[], groups: [] as {target: TutorialTarget; items: MappedPracticeItem[]}[]};

    const groups: {target: TutorialTarget; items: MappedPracticeItem[]}[] = [];
    const flat: MappedPracticeItem[] = [];

    for (const target of activeTutorial.solvableTargets) {
      const ex = chapter.exercises.find((e) => e.id === target.exerciseId);
      if (!ex) continue;
      const wantedNums = new Set(target.questionNumbers);
      const matchingQs = ex.questions.filter((q) => wantedNums.has(q.number));
      const items: MappedPracticeItem[] = matchingQs.map((q) => ({
        target,
        exerciseLabel: ex.label,
        exerciseId: ex.id,
        question: q,
      }));
      if (items.length > 0) {
        groups.push({target, items});
        flat.push(...items);
      }
    }

    return {flat, groups};
  }, [activeTutorial, chapter.exercises]);

  if (!activeTutorial) {
    return (
      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        No tutorial lessons available for this chapter yet.
      </div>
    );
  }

  const readingTextClass = largeReadingText
    ? 'text-[17px] leading-[1.8]'
    : 'text-[15px] leading-[1.7]';

  // Walkthrough calculations
  const totalWalkSteps = activeTutorial.walkthrough.steps.length;
  const currentWalkSteps = walkthroughStepByTut[activeTutorial.id] ?? 1;
  const allWalkStepsVisible = currentWalkSteps >= totalWalkSteps;

  // Quick check state
  const selectedCheckOption = quickCheckChoiceByTut[activeTutorial.id] ?? null;
  const isCheckAnswered = selectedCheckOption !== null;
  const isCheckCorrect = selectedCheckOption === activeTutorial.quickCheck.correctIndex;

  // Practice Desk calculations
  const flatPractice = mappedQuestionsByTarget.flat;
  const activePracticeIdx = Math.min(
    selectedPracticeIdxByTut[activeTutorial.id] ?? 0,
    Math.max(0, flatPractice.length - 1),
  );
  const activePracticeItem = flatPractice[activePracticeIdx];

  const renderPracticeDesk = () => {
    if (!activePracticeItem) return null;
    const q = activePracticeItem.question;
    const hasSubParts = Boolean(q.subParts && q.subParts.length > 0);
    const activeSpIdx = hasSubParts
      ? Math.min(practiceSubPartIdx[q.id] ?? 0, q.subParts!.length - 1)
      : 0;
    const activeSubPart = hasSubParts ? q.subParts![activeSpIdx] : null;

    const stepScopeKey = activeSubPart ? `${q.id}::${activeSpIdx}` : q.id;
    const stepsList = activeSubPart ? activeSubPart.steps : q.steps;
    const answerText = activeSubPart ? activeSubPart.answer : q.answer;
    const givenText = activeSubPart ? activeSubPart.given : q.given;
    const formulaText = activeSubPart ? activeSubPart.formulaUsed : q.formulaUsed;

    const revealedCount = practiceRevealedSteps[stepScopeKey] ?? 0;
    const isHintVisible = Boolean(practiceShowHint[q.id]);
    const isMarkedDone = Boolean(solvedPracticeKeys[q.id]);
    const hasHintContent = Boolean(q.hint || givenText || formulaText);
    const hasNextPractice = activePracticeIdx < flatPractice.length - 1;

    return (
      <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950/60">
        {/* Practice Item Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="font-mono font-semibold text-zinc-950 dark:text-zinc-100">
              {activePracticeItem.exerciseLabel} · Q{q.number}
            </span>
            {activePracticeItem.target.goalLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{activePracticeItem.target.goalLabel}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              onPracticeTarget(activeTutorial.title, activePracticeItem.target, q.id)
            }
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400 whitespace-nowrap shrink-0"
          >
            Open in Full Exercises
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        {/* Question Prompt & Optional Figure */}
        <div
          className={`mt-4 ${
            q.figure ? 'grid gap-5 md:grid-cols-[1fr_240px] items-start' : ''
          }`}
        >
          <div className={`space-y-1.5 ${readingTextClass} font-medium text-zinc-950 dark:text-zinc-100`}>
            {q.question.split('\n').map((line, idx) => (
              <div key={idx}>
                <MathText text={line} />
              </div>
            ))}
          </div>
          {q.figure && <QuestionFigure id={q.figure} variant="question" />}
        </div>

        {/* Sub-Part Switcher if Multi-Part Question */}
        {hasSubParts && q.subParts && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Select Part:
            </span>
            {q.subParts.map((sp, spIdx) => (
              <button
                key={sp.label}
                type="button"
                onClick={() => setPracticeSubPartIdx((prev) => ({...prev, [q.id]: spIdx}))}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeSpIdx === spIdx
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        )}

        {activeSubPart && (
          <div className="mt-3 rounded-lg border border-zinc-200/80 bg-white px-4 py-3 text-sm font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
            <span className="mr-1.5 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
              {activeSubPart.label}
            </span>
            <MathText text={activeSubPart.prompt} />
          </div>
        )}

        {/* Hint Box */}
        {isHintVisible && hasHintContent && (
          <div className="mt-4 space-y-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            {q.hint && (
              <div>
                <span className="font-semibold text-zinc-950 dark:text-zinc-100">Hint: </span>
                <MathText text={q.hint} />
              </div>
            )}
            {givenText && (
              <div>
                <span className="font-semibold text-zinc-950 dark:text-zinc-100">Given: </span>
                <MathText text={givenText} />
              </div>
            )}
            {formulaText && (
              <div>
                <span className="font-semibold text-blue-700 dark:text-blue-400">Formula: </span>
                <MathText text={formulaText} />
              </div>
            )}
          </div>
        )}

        {/* Progressive Revealed Steps */}
        {revealedCount > 0 && (
          <div className="mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-900">
            <ol className={`divide-y divide-zinc-100 ${readingTextClass} text-zinc-800 dark:divide-zinc-800 dark:text-zinc-200`}>
              {stepsList.slice(0, revealedCount).map((rawStep, sIdx) => {
                const parsed = parseSolutionStep(rawStep);
                return (
                  <li key={sIdx} className="py-2.5 first:pt-0.5 last:pb-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-semibold tabular-nums text-blue-600 dark:text-blue-400 shrink-0">
                        Step {sIdx + 1}
                      </span>
                      {parsed.title && (
                        <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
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

            {revealedCount >= stepsList.length && (
              <div className="mt-3 flex items-start gap-2 border-t border-zinc-100 pt-3 text-sm font-medium text-zinc-950 dark:border-zinc-800 dark:text-zinc-100">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Answer:{' '}
                  </span>
                  <MathText text={answerText} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Practice Action Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {revealedCount < stepsList.length ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setPracticeRevealedSteps((prev) => ({
                      ...prev,
                      [stepScopeKey]: revealedCount + 1,
                    }))
                  }
                  className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                >
                  {revealedCount === 0
                    ? 'Check Step 1'
                    : `Reveal Step ${revealedCount + 1} of ${stepsList.length}`}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPracticeRevealedSteps((prev) => ({
                      ...prev,
                      [stepScopeKey]: stepsList.length,
                    }))
                  }
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 whitespace-nowrap"
                >
                  Show Full Solution
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setPracticeRevealedSteps((prev) => ({
                    ...prev,
                    [stepScopeKey]: 0,
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Hide Solution
              </button>
            )}

            {hasHintContent && (
              <button
                type="button"
                onClick={() =>
                  setPracticeShowHint((prev) => ({...prev, [q.id]: !prev[q.id]}))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 whitespace-nowrap"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {isHintVisible ? 'Hide Hint' : 'Hint'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSolvedPracticeKeys((prev) => ({...prev, [q.id]: !isMarkedDone}));
                if (!isMarkedDone && hasNextPractice) {
                  setSelectedPracticeIdxByTut((prev) => ({
                    ...prev,
                    [activeTutorial.id]: activePracticeIdx + 1,
                  }));
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isMarkedDone
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200'
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {isMarkedDone
                ? 'Solved'
                : hasNextPractice
                ? 'Solved · Next Q'
                : 'Mark Solved'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mt-6 space-y-5">
      {/* Minimal Lesson Switcher Strip */}
      <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {tutorials.map((tut, idx) => (
            <button
              key={tut.id}
              type="button"
              onClick={() => {
                setActiveLessonIdx(idx);
                setShowVisual(false);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeLessonIdx === idx
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              Lesson {idx + 1}: <span className="max-w-[210px] truncate inline-block align-bottom">{tut.title}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenFullExercises}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-3.5 w-3.5" />
          View All Exercises
        </button>
      </div>

      {/* Single Clean Editorial Lesson Sheet (Hairline Sections, Zero Nested Box Clutter) */}
      <article className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-800">
        {/* SECTION 1: THE IDEA & HOW TO SOLVE */}
        <section className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
              Lesson {activeLessonIdx + 1} of {tutorials.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Covers {activeTutorial.solvableTargets.map((t) => t.exerciseLabel).join(', ')}
            </span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            <MathText text={activeTutorial.title} />
          </h2>

          {/* Plain-English Simple Idea */}
          <div className={`mt-3 max-w-3xl ${readingTextClass} text-zinc-700 dark:text-zinc-300`}>
            <MathText text={activeTutorial.simpleIdea} />
          </div>

          {/* Clean Numbered How-To Steps */}
          <div className="mt-6">
            <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              How to solve questions in 3 steps
            </h3>
            <ol className="mt-3 divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {activeTutorial.howToSteps.map((step, sIdx) => (
                <li
                  key={sIdx}
                  className={`flex items-baseline gap-3.5 py-2.5 first:pt-0 last:pb-0 ${readingTextClass} text-zinc-800 dark:text-zinc-200`}
                >
                  <span className="font-mono text-xs font-bold tabular-nums text-blue-600 dark:text-blue-400 shrink-0">
                    {String(sIdx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <MathText text={step} />
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Quiet Mistake Note (No Heavy Alert Card) */}
          <div className="mt-5 flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">Watch out: </span>
              <MathText text={activeTutorial.watchOut} />
            </div>
          </div>

          {/* Optional Interactive Visual Stage Toggle */}
          {activeTutorial.includeVisualizer && (
            <div className="no-print mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setShowVisual((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                {showVisual ? 'Hide Interactive Visual' : 'Explore Concept Visually'}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showVisual ? 'rotate-180' : ''}`}
                />
              </button>

              {showVisual && (
                <div className="mt-4">
                  <InteractiveVisualizer id={chapter.visualizer} />
                </div>
              )}
            </div>
          )}
        </section>

        {/* SECTION 2: INTERACTIVE STEP-BY-STEP WALKTHROUGH */}
        <section className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                Worked Example
              </div>
              <h3 className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                Follow one problem step-by-step
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                setWalkthroughStepByTut((prev) => ({
                  ...prev,
                  [activeTutorial.id]: allWalkStepsVisible ? 1 : totalWalkSteps,
                }))
              }
              className="no-print text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {allWalkStepsVisible ? 'Reset to Step 1' : 'Show All Steps'}
            </button>
          </div>

          <div className={`mt-3 rounded-lg bg-zinc-50 px-4 py-3.5 ${readingTextClass} font-medium text-zinc-950 dark:bg-zinc-950/60 dark:text-zinc-100`}>
            <MathText text={activeTutorial.walkthrough.prompt} />
          </div>

          <ol className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {activeTutorial.walkthrough.steps.slice(0, currentWalkSteps).map((step, sIdx) => (
              <li
                key={sIdx}
                className={`py-3 first:pt-1 ${readingTextClass} text-zinc-800 dark:text-zinc-200`}
              >
                <span className="mr-2 font-mono text-xs font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                  Step {sIdx + 1}
                </span>
                <MathText text={step} />
              </li>
            ))}
          </ol>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            {!allWalkStepsVisible ? (
              <button
                type="button"
                onClick={() =>
                  setWalkthroughStepByTut((prev) => ({
                    ...prev,
                    [activeTutorial.id]: currentWalkSteps + 1,
                  }))
                }
                className="no-print rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Next Step ({currentWalkSteps + 1} of {totalWalkSteps})
              </button>
            ) : (
              <div className="flex items-start gap-2 rounded-lg bg-emerald-50/75 px-4 py-2.5 text-sm font-medium text-zinc-950 dark:bg-emerald-950/35 dark:text-zinc-100 w-full">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Answer:{' '}
                  </span>
                  <MathText text={activeTutorial.walkthrough.answer} />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: 1-MINUTE QUICK CHECK */}
        <section className="no-print p-5 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                Quick Check
              </div>
              <h3 className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                Test if the method clicked
              </h3>
            </div>
            {isCheckAnswered && (
              <button
                type="button"
                onClick={() =>
                  setQuickCheckChoiceByTut((prev) => ({...prev, [activeTutorial.id]: null}))
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          <div className={`mt-3 ${readingTextClass} font-medium text-zinc-950 dark:text-zinc-100`}>
            <MathText text={activeTutorial.quickCheck.question} />
          </div>

          <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
            {activeTutorial.quickCheck.options.map((opt, optIdx) => {
              const isSelected = selectedCheckOption === optIdx;
              const isRight = optIdx === activeTutorial.quickCheck.correctIndex;
              let btnStyle =
                'border-zinc-200 bg-white text-zinc-800 hover:border-blue-500 hover:bg-blue-50/30 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-blue-500';
              if (isCheckAnswered) {
                if (isRight) {
                  btnStyle =
                    'border-emerald-500 bg-emerald-50/70 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100';
                } else if (isSelected) {
                  btnStyle =
                    'border-rose-400 bg-rose-50/70 text-rose-950 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-100';
                } else {
                  btnStyle =
                    'border-zinc-200/70 bg-zinc-50/50 text-zinc-500 dark:border-zinc-800/70 dark:bg-zinc-950/30 dark:text-zinc-500';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() =>
                    setQuickCheckChoiceByTut((prev) => ({
                      ...prev,
                      [activeTutorial.id]: optIdx,
                    }))
                  }
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${btnStyle}`}
                >
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-semibold opacity-70 shrink-0">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <div className="min-w-0">
                      <MathText text={opt} />
                    </div>
                  </div>
                  {isCheckAnswered && isRight && (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                      Correct
                    </span>
                  )}
                  {isCheckAnswered && isSelected && !isRight && (
                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                      Incorrect
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {isCheckAnswered && (
            <div className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              <span
                className={`font-semibold mr-1.5 ${
                  isCheckCorrect
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isCheckCorrect ? 'Spot on:' : 'Not quite:'}
              </span>
              <MathText text={activeTutorial.quickCheck.explanation} />
            </div>
          )}
        </section>

        {/* SECTION 4: SOLVE REAL NCERT QUESTIONS RIGHT HERE */}
        {flatPractice.length > 0 && (
          <section className="no-print p-5 sm:p-8">
            <div>
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Real NCERT Practice
              </div>
              <h3 className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                Try these exercise questions step-by-step
              </h3>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Pick any question below to solve right here—solutions stay hidden until you ask for a hint or check a step.
              </p>
            </div>

            {/* Question Selector Grouped Cleanly by Exercise */}
            <div className="mt-4 space-y-2.5">
              {mappedQuestionsByTarget.groups.map((grp) => (
                <div key={grp.target.exerciseId} className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 min-w-[68px] text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {grp.target.exerciseLabel}
                  </span>
                  {grp.items.map((item) => {
                    const flatIdx = flatPractice.findIndex(
                      (f) => f.question.id === item.question.id,
                    );
                    const isSelected = flatIdx === activePracticeIdx;
                    const isDone = Boolean(solvedPracticeKeys[item.question.id]);

                    return (
                      <button
                        key={item.question.id}
                        type="button"
                        onClick={() =>
                          setSelectedPracticeIdxByTut((prev) => ({
                            ...prev,
                            [activeTutorial.id]: flatIdx,
                          }))
                        }
                        className={`inline-flex h-8 min-w-[2.5rem] items-center justify-center gap-1 rounded-md px-2.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : isDone
                            ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border border-zinc-200 bg-white text-zinc-700 hover:border-blue-500 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300'
                        }`}
                      >
                        <span>Q{item.question.number}</span>
                        {isDone && <Check className="h-3 w-3" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Active Guided Practice Desk */}
            {renderPracticeDesk()}
          </section>
        )}
      </article>

      {/* Prev / Next Lesson Footer */}
      {tutorials.length > 1 && (
        <div className="no-print flex items-center justify-between gap-3">
          {activeLessonIdx > 0 ? (
            <button
              type="button"
              onClick={() => {
                setActiveLessonIdx((i) => i - 1);
                setShowVisual(false);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous Lesson
            </button>
          ) : (
            <div />
          )}

          {activeLessonIdx < tutorials.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                setActiveLessonIdx((i) => i + 1);
                setShowVisual(false);
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Next Lesson: {tutorials[activeLessonIdx + 1].title}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenFullExercises}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900"
            >
              Open Full Chapter Exercises
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
