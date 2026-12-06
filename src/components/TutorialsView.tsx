import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  Layers,
  Lightbulb,
  RotateCcw,
  Sigma,
} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import type {
  ChapterData,
  ClassLevel,
  NcertExampleItem,
  QuestionItem,
  TutorialModule,
  TutorialTarget,
} from '../types/ncert';
import {MathText} from './MathText';
import {QuestionFigure} from './QuestionFigure';

interface TutorialsViewProps {
  classLevel: ClassLevel;
  chapter: ChapterData;
  tutorials: TutorialModule[];
  examples: NcertExampleItem[];
  initialLessonIndex?: number;
  solvedKeys: string[];
  largeReadingText: boolean;
  onLessonChange?: (lessonIndex: number) => void;
  onToggleSolved: (itemKey: string) => void;
  onPracticeTarget: (tutorialTitle: string, target: TutorialTarget, questionId?: string) => void;
  onOpenFullExercises: () => void;
}

interface MappedPracticeItem {
  target: TutorialTarget;
  exerciseLabel: string;
  exerciseId: string;
  question: QuestionItem;
}

type TutorialStage = 'concept' | 'examples' | 'check' | 'practice';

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
  examples,
  initialLessonIndex = 0,
  solvedKeys,
  largeReadingText,
  onLessonChange,
  onToggleSolved,
  onPracticeTarget,
  onOpenFullExercises,
}) => {
  const [activeLessonIdx, setActiveLessonIdx] = useState(initialLessonIndex);
  const [activeStage, setActiveStage] = useState<TutorialStage>('concept');
  const [fullScrollMode, setFullScrollMode] = useState(false);
  const [showFormulaStrip, setShowFormulaStrip] = useState(true);

  const [walkthroughStepByTut, setWalkthroughStepByTut] = useState<Record<string, number>>({});
  const [quickCheckChoiceByTut, setQuickCheckChoiceByTut] = useState<Record<string, number | null>>({});

  const [selectedExampleIdxByTut, setSelectedExampleIdxByTut] = useState<Record<string, number>>({});
  const [exampleRevealedSteps, setExampleRevealedSteps] = useState<Record<string, number>>({});
  const [exampleMethod, setExampleMethod] = useState<Record<string, 'primary' | 'alternate'>>({});

  const [selectedPracticeIdxByTut, setSelectedPracticeIdxByTut] = useState<Record<string, number>>({});
  const [practiceSubPartIdx, setPracticeSubPartIdx] = useState<Record<string, number>>({});
  const [practiceRevealedSteps, setPracticeRevealedSteps] = useState<Record<string, number>>({});
  const [practiceShowHint, setPracticeShowHint] = useState<Record<string, boolean>>({});
  const [practiceMethod, setPracticeMethod] = useState<Record<string, 'primary' | 'alternate'>>({});

  useEffect(() => {
    setActiveLessonIdx(
      Math.min(Math.max(0, initialLessonIndex), Math.max(0, tutorials.length - 1)),
    );
    setActiveStage('concept');
  }, [initialLessonIndex, tutorials.length]);

  useEffect(() => {
    setActiveStage('concept');
    setWalkthroughStepByTut({});
    setQuickCheckChoiceByTut({});
    setSelectedExampleIdxByTut({});
    setExampleRevealedSteps({});
    setExampleMethod({});
    setSelectedPracticeIdxByTut({});
    setPracticeSubPartIdx({});
    setPracticeRevealedSteps({});
    setPracticeShowHint({});
    setPracticeMethod({});
  }, [classLevel, chapter.number]);

  const selectLesson = (idx: number) => {
    setActiveLessonIdx(idx);
    setActiveStage('concept');
    onLessonChange?.(idx);
  };

  const activeTutorial = tutorials[activeLessonIdx] ?? tutorials[0];

  const lessonExamples = useMemo(() => {
    if (examples.length === 0) return [];
    const matched = examples.filter((ex) => ex.tutorialIndex === activeLessonIdx);
    if (matched.length > 0) return matched;
    if (tutorials.length === 1) return examples;
    return [];
  }, [examples, activeLessonIdx, tutorials.length]);

  const mappedQuestionsByTarget = useMemo(() => {
    if (!activeTutorial) {
      return {
        flat: [] as MappedPracticeItem[],
        groups: [] as {target: TutorialTarget; items: MappedPracticeItem[]}[],
      };
    }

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
      <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        No tutorial lessons available for this chapter yet.
      </div>
    );
  }

  const readingTextClass = largeReadingText
    ? 'text-[17px] leading-[1.8]'
    : 'text-[15px] leading-[1.7]';

  const lessonMasteredKey = `tut:${activeTutorial.id}`;
  const isLessonMastered = solvedKeys.includes(`${classLevel}:${lessonMasteredKey}`);

  const totalWalkSteps = activeTutorial.walkthrough.steps.length;
  const currentWalkSteps = walkthroughStepByTut[activeTutorial.id] ?? 1;
  const allWalkStepsVisible = currentWalkSteps >= totalWalkSteps;

  const selectedCheckOption = quickCheckChoiceByTut[activeTutorial.id] ?? null;
  const isCheckAnswered = selectedCheckOption !== null;
  const isCheckCorrect = selectedCheckOption === activeTutorial.quickCheck.correctIndex;

  const activeExIdx = Math.min(
    selectedExampleIdxByTut[activeTutorial.id] ?? 0,
    Math.max(0, lessonExamples.length - 1),
  );
  const activeLessonExample = lessonExamples[activeExIdx];

  const flatPractice = mappedQuestionsByTarget.flat;
  const activePracticeIdx = Math.min(
    selectedPracticeIdxByTut[activeTutorial.id] ?? 0,
    Math.max(0, flatPractice.length - 1),
  );
  const activePracticeItem = flatPractice[activePracticeIdx];

  const solvedPracticeCount = flatPractice.filter((item) =>
    solvedKeys.includes(`${classLevel}:q:${item.question.id}`),
  ).length;

  const stages: {id: TutorialStage; label: string; countLabel: string}[] = [
    {
      id: 'concept',
      label: '1. Concept & Method',
      countLabel: `${activeTutorial.howToSteps.length} steps`,
    },
    {
      id: 'examples',
      label: '2. Solved Examples',
      countLabel: `${1 + lessonExamples.length} worked`,
    },
    {
      id: 'check',
      label: '3. Quick Check',
      countLabel: isCheckCorrect ? 'Passed' : '1 question',
    },
    ...(flatPractice.length > 0
      ? [
          {
            id: 'practice' as TutorialStage,
            label: '4. Practice NCERT',
            countLabel: `${solvedPracticeCount}/${flatPractice.length} Qs`,
          },
        ]
      : []),
  ];

  const showSection = (stage: TutorialStage) =>
    fullScrollMode || activeStage === stage;

  const goStage = (stage: TutorialStage) => {
    setActiveStage(stage);
    window.scrollTo({top: 120, behavior: 'smooth'});
  };

  const renderLessonExampleDesk = () => {
    if (!activeLessonExample) return null;
    const ex = activeLessonExample;
    const method = exampleMethod[ex.id] ?? 'primary';
    const hasAlt = Boolean(ex.alternateMethod);
    const stepsList =
      hasAlt && method === 'alternate' ? ex.alternateMethod!.steps : ex.steps;
    const answerText =
      hasAlt && method === 'alternate' && ex.alternateMethod?.answer
        ? ex.alternateMethod.answer
        : ex.answer;
    const revealedCount = exampleRevealedSteps[ex.id] ?? 0;
    const isUnderstood = solvedKeys.includes(`${classLevel}:ex:${ex.id}`);

    return (
      <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="font-mono font-semibold text-zinc-950 dark:text-zinc-100">
              {ex.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{ex.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{ex.difficulty}</span>
          </div>

          {hasAlt && (
            <div className="flex items-center gap-1 rounded-lg bg-zinc-200/70 p-0.5 dark:bg-zinc-800">
              <button
                type="button"
                onClick={() => setExampleMethod((prev) => ({...prev, [ex.id]: 'primary'}))}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  method === 'primary'
                    ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Standard NCERT
              </button>
              <button
                type="button"
                onClick={() => setExampleMethod((prev) => ({...prev, [ex.id]: 'alternate'}))}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  method === 'alternate'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Alternate
              </button>
            </div>
          )}
        </div>

        <div className={`mt-4 ${readingTextClass} font-medium text-zinc-950 dark:text-zinc-100`}>
          <MathText text={ex.question} />
        </div>

        {(ex.given || ex.formulaUsed) && method === 'primary' && (
          <div className="mt-4 space-y-1.5 rounded-lg border border-zinc-200/80 bg-white px-4 py-3 text-xs sm:text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            {ex.given && (
              <div>
                <span className="font-semibold text-zinc-950 dark:text-zinc-100">Given: </span>
                <MathText text={ex.given} />
              </div>
            )}
            {ex.formulaUsed && (
              <div>
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  Formula:{' '}
                </span>
                <MathText text={ex.formulaUsed} />
              </div>
            )}
          </div>
        )}

        {revealedCount > 0 && (
          <div className="solution-math mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-900">
            <ol
              className={`divide-y divide-zinc-100 ${readingTextClass} text-zinc-800 dark:divide-zinc-800 dark:text-zinc-200`}
            >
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
              <div className="mt-3 space-y-2.5 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                <div className="flex items-start gap-2 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                  <div>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      Answer:{' '}
                    </span>
                    <MathText text={answerText} />
                  </div>
                </div>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                      Key Takeaway:{' '}
                    </span>
                    <MathText text={ex.keyTakeaway} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {revealedCount < stepsList.length ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setExampleRevealedSteps((prev) => ({
                      ...prev,
                      [ex.id]: revealedCount + 1,
                    }))
                  }
                  className="rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 whitespace-nowrap"
                >
                  {revealedCount === 0
                    ? 'Reveal Step 1'
                    : `Next Step (${revealedCount + 1} of ${stepsList.length})`}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExampleRevealedSteps((prev) => ({
                      ...prev,
                      [ex.id]: stepsList.length,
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
                  setExampleRevealedSteps((prev) => ({...prev, [ex.id]: 0}))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Hide Solution
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleSolved(`ex:${ex.id}`)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              isUnderstood
                ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            {isUnderstood ? 'Example Understood' : 'Got It'}
          </button>
        </div>
      </div>
    );
  };

  const renderPracticeDesk = () => {
    if (!activePracticeItem) return null;
    const q = activePracticeItem.question;
    const hasSubParts = Boolean(q.subParts && q.subParts.length > 0);
    const activeSpIdx = hasSubParts
      ? Math.min(practiceSubPartIdx[q.id] ?? 0, q.subParts!.length - 1)
      : 0;
    const activeSubPart = hasSubParts ? q.subParts![activeSpIdx] : null;

    const stepScopeKey = activeSubPart ? `${q.id}::${activeSpIdx}` : q.id;
    const methodChoice = practiceMethod[stepScopeKey] ?? 'primary';
    const altObj = activeSubPart ? activeSubPart.alternateSolution : q.alternateSolution;
    const hasAlt = Boolean(altObj);

    const baseSteps = activeSubPart ? activeSubPart.steps : q.steps;
    const baseAnswer = activeSubPart ? activeSubPart.answer : q.answer;
    const stepsList = hasAlt && methodChoice === 'alternate' ? altObj!.steps : baseSteps;
    const answerText =
      hasAlt && methodChoice === 'alternate' && altObj?.answer ? altObj.answer : baseAnswer;

    const givenText = activeSubPart ? activeSubPart.given : q.given;
    const formulaText = activeSubPart ? activeSubPart.formulaUsed : q.formulaUsed;

    const revealedCount = practiceRevealedSteps[stepScopeKey] ?? 0;
    const isHintVisible = Boolean(practiceShowHint[q.id]);
    const isMarkedDone = solvedKeys.includes(`${classLevel}:q:${q.id}`);
    const hasHintContent = Boolean(q.hint || givenText || formulaText);
    const hasNextPractice = activePracticeIdx < flatPractice.length - 1;

    return (
      <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950/60">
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

          <div className="flex flex-wrap items-center gap-3">
            {hasAlt && (
              <div className="flex items-center gap-1 rounded-lg bg-zinc-200/70 p-0.5 dark:bg-zinc-800">
                <button
                  type="button"
                  onClick={() =>
                    setPracticeMethod((prev) => ({...prev, [stepScopeKey]: 'primary'}))
                  }
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    methodChoice === 'primary'
                      ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-900 dark:text-zinc-50'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPracticeMethod((prev) => ({...prev, [stepScopeKey]: 'alternate'}))
                  }
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    methodChoice === 'alternate'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Alternate
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                onPracticeTarget(activeTutorial.title, activePracticeItem.target, q.id)
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400 whitespace-nowrap shrink-0"
            >
              Open in Exercise Solutions
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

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
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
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
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  Formula:{' '}
                </span>
                <MathText text={formulaText} />
              </div>
            )}
          </div>
        )}

        {revealedCount > 0 && (
          <div className="solution-math mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-900">
            <ol
              className={`divide-y divide-zinc-100 ${readingTextClass} text-zinc-800 dark:divide-zinc-800 dark:text-zinc-200`}
            >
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
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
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
                  className="rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 whitespace-nowrap"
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

          <button
            type="button"
            onClick={() => {
              onToggleSolved(`q:${q.id}`);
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
                : 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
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
    );
  };

  return (
    <div className="mt-6 space-y-5">
      {/* Lesson Switcher + View Mode */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        {tutorials.length > 1 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {tutorials.map((tut, idx) => {
              const mastered = solvedKeys.includes(`${classLevel}:tut:${tut.id}`);
              return (
                <button
                  key={tut.id}
                  type="button"
                  onClick={() => selectLesson(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeLessonIdx === idx
                      ? 'bg-blue-600 text-white'
                      : mastered
                      ? 'border border-emerald-300 bg-emerald-50/80 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                  }`}
                >
                  {mastered && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>
                    Lesson {idx + 1}: {tut.title}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={() => setFullScrollMode((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 whitespace-nowrap shrink-0"
        >
          <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          {fullScrollMode ? 'Guided Step View' : 'Show Full Lesson'}
        </button>
      </div>

      {/* Main Tutorial Card */}
      <article className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-800">
        {/* Lesson Masthead & 4-Stage Guided Stepper */}
        <header className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                Lesson {activeLessonIdx + 1} of {tutorials.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Covers {activeTutorial.solvableTargets.map((t) => t.exerciseLabel).join(', ')}
              </span>
              {flatPractice.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {solvedPracticeCount}/{flatPractice.length} Qs solved
                  </span>
                </>
              )}
            </div>

            {chapter.formulas.length > 0 && (
              <button
                type="button"
                onClick={() => setShowFormulaStrip((v) => !v)}
                className="no-print inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap"
              >
                <Sigma className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                {showFormulaStrip
                  ? 'Hide Formulas'
                  : `Key Formulas (${chapter.formulas.length})`}
              </button>
            )}
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            <MathText text={activeTutorial.title} />
          </h2>

          <div className={`mt-2.5 max-w-3xl ${readingTextClass} text-zinc-700 dark:text-zinc-300`}>
            <MathText text={activeTutorial.simpleIdea} />
          </div>

          {showFormulaStrip && chapter.formulas.length > 0 && (
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {chapter.formulas.map((f) => (
                <div
                  key={f.name}
                  className="rounded-lg border border-zinc-200/80 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {f.name}
                  </div>
                  <div className="mt-1 overflow-x-auto text-sm text-zinc-950 dark:text-zinc-100">
                    <MathText text={`$${f.expression}$`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!fullScrollMode && (
            <div
              role="tablist"
              aria-label="Lesson learning stages"
              className="no-print mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {stages.map((st) => {
                const isSelected = activeStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStage(st.id)}
                    className={`flex flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100'
                        : 'border-zinc-200 bg-zinc-50/60 text-zinc-700 hover:bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-300 dark:hover:bg-zinc-800/60'
                    }`}
                  >
                    <span className="text-xs font-semibold whitespace-nowrap">
                      {st.label}
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {st.countLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* STAGE 1: METHOD, QUESTION-TYPE PLAYBOOK & WATCH OUT */}
        {showSection('concept') && (
          <section className="p-5 sm:p-7">
            <div>
              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-100">
                How to solve any question in {activeTutorial.howToSteps.length} steps
              </h3>
              <ol className="mt-3.5 divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {activeTutorial.howToSteps.map((step, sIdx) => (
                  <li
                    key={sIdx}
                    className={`flex items-baseline gap-3.5 py-3 first:pt-0 last:pb-0 ${readingTextClass} text-zinc-800 dark:text-zinc-200`}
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

            {activeTutorial.questionTypes && activeTutorial.questionTypes.length > 0 && (
              <div className="mt-7 border-t border-zinc-100 pt-6 dark:border-zinc-800/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <Compass className="h-3.5 w-3.5" />
                  Question-Type Playbook
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  How to spot & crack every NCERT question pattern
                </h3>
                <div className="mt-3.5 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/50 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/40">
                  {activeTutorial.questionTypes.map((qt, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:px-5 grid gap-2 sm:grid-cols-[1.1fr_1.4fr] sm:gap-5"
                    >
                      <div>
                        <div className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                          <MathText text={qt.pattern} />
                        </div>
                        <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                            Spot it:{' '}
                          </span>
                          <MathText text={qt.clue} />
                        </div>
                      </div>
                      <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Game plan:{' '}
                        </span>
                        <MathText text={qt.strategy} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 flex items-start gap-2 rounded-lg border border-amber-200/70 bg-amber-50/50 px-4 py-3 text-xs sm:text-sm leading-relaxed text-zinc-700 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-zinc-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                  Watch out:{' '}
                </span>
                <MathText text={activeTutorial.watchOut} />
              </div>
            </div>

            {!fullScrollMode && (
              <div className="no-print mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => goStage('examples')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white"
                >
                  Next: Solved Examples
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* STAGE 2: GUIDED WALKTHROUGH + OFFICIAL NCERT EXAMPLES */}
        {showSection('examples') && (
          <section className="p-5 sm:p-7 space-y-8">
            {/* Guided Walkthrough */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    Guided Walkthrough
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

              <div
                className={`mt-3 rounded-lg border border-zinc-200/80 bg-zinc-50 px-4 py-3.5 ${readingTextClass} font-medium text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-100`}
              >
                <MathText text={activeTutorial.walkthrough.prompt} />
              </div>

              <ol className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {activeTutorial.walkthrough.steps
                  .slice(0, currentWalkSteps)
                  .map((step, sIdx) => (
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
                    className="no-print rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950"
                  >
                    Next Step ({currentWalkSteps + 1} of {totalWalkSteps})
                  </button>
                ) : (
                  <div className="flex items-start gap-2 rounded-lg bg-emerald-50/75 px-4 py-2.5 text-sm font-medium text-zinc-950 dark:bg-emerald-950/35 dark:text-zinc-100 w-full">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <div>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Answer:{' '}
                      </span>
                      <MathText text={activeTutorial.walkthrough.answer} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Official NCERT Examples for this Lesson */}
            {lessonExamples.length > 0 && (
              <div className="no-print border-t border-zinc-200 pt-7 dark:border-zinc-800">
                <div>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    NCERT Solved Examples
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    Official textbook examples for this topic
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    Try solving each example yourself first, then reveal steps one by one.
                  </p>
                </div>

                {lessonExamples.length > 1 && (
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {lessonExamples.map((ex, idx) => {
                      const isSel = idx === activeExIdx;
                      const isDone = solvedKeys.includes(`${classLevel}:ex:${ex.id}`);
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() =>
                            setSelectedExampleIdxByTut((prev) => ({
                              ...prev,
                              [activeTutorial.id]: idx,
                            }))
                          }
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                            isSel
                              ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-900'
                              : isDone
                              ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300'
                          }`}
                        >
                          <span>{ex.number}</span>
                          {isDone && <Check className="h-3 w-3" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {renderLessonExampleDesk()}
              </div>
            )}

            {!fullScrollMode && (
              <div className="no-print flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => goStage('concept')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back to Method
                </button>
                <button
                  type="button"
                  onClick={() => goStage('check')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950"
                >
                  Next: Quick Check
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* STAGE 3: QUICK CHECK + READINESS CHECKLIST */}
        {showSection('check') && (
          <section className="p-5 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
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
                      setQuickCheckChoiceByTut((prev) => ({
                        ...prev,
                        [activeTutorial.id]: null,
                      }))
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
                    'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:hover:border-zinc-600';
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
            </div>

            {/* Readiness Checklist */}
            <div className="no-print flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-950/40">
              <div>
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Before Moving On
                </div>
                {activeTutorial.checklist && activeTutorial.checklist.length > 0 ? (
                  <ul className="mt-2 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {activeTutorial.checklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        <MathText text={item} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Feel confident with the method and solved examples? Mark this lesson complete.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onToggleSolved(lessonMasteredKey)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isLessonMastered
                    ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'bg-zinc-950 text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white'
                }`}
              >
                <Check className="h-4 w-4" />
                {isLessonMastered ? 'Lesson Mastered' : 'Mark Lesson Complete'}
              </button>
            </div>

            {!fullScrollMode && (
              <div className="no-print flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => goStage('examples')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back to Examples
                </button>
                {flatPractice.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => goStage('practice')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950"
                  >
                    Next: Practice NCERT Questions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenFullExercises}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950"
                  >
                    Open Exercise Solutions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </section>
        )}

        {/* STAGE 4: REAL NCERT PRACTICE */}
        {flatPractice.length > 0 && showSection('practice') && (
          <section className="no-print p-5 sm:p-7">
            <div>
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Real NCERT Practice
              </div>
              <h3 className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                Solve these NCERT questions using what you learned
              </h3>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Solutions stay hidden until you ask for a hint or check a step.
              </p>
            </div>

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
                    const isDone = solvedKeys.includes(`${classLevel}:q:${item.question.id}`);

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
                            ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-900'
                            : isDone
                            ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300'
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

            {renderPracticeDesk()}

            {!fullScrollMode && (
              <div className="mt-6 flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => goStage('check')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back to Quick Check
                </button>
                <button
                  type="button"
                  onClick={onOpenFullExercises}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Open All Exercise Solutions
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </section>
        )}
      </article>

      {/* Prev / Next Lesson Footer */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        {activeLessonIdx > 0 ? (
          <button
            type="button"
            onClick={() => {
              selectLesson(activeLessonIdx - 1);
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
              selectLesson(activeLessonIdx + 1);
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950"
          >
            <span className="truncate">Next Lesson: {tutorials[activeLessonIdx + 1].title}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenFullExercises}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 whitespace-nowrap"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Solve Full Exercises
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
