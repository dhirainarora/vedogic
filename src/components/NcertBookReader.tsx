import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Printer,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import {getOfficialNcertBookInfo} from '../data/ncertBookUrls';
import {getNcertExamplesForChapter} from '../data/ncertExamplesByClass';
import type {ChapterData, ClassLevel} from '../types/ncert';
import {InteractiveVisualizer} from './InteractiveVisualizer';
import {MathText} from './MathText';
import {QuestionFigure} from './QuestionFigure';

export type BookViewMode = 'pages' | 'pdf';

interface NcertBookReaderProps {
  classLevel: ClassLevel;
  chapter: ChapterData;
  importantKeys: string[];
  largeReadingText: boolean;
  viewMode?: BookViewMode;
  onViewModeChange?: (mode: BookViewMode) => void;
  onToggleImportant: (questionId: string) => void;
  onJumpToSolution: (exerciseId: string, questionId?: string) => void;
  onOpenExamples?: () => void;
}

export const NcertBookReader: React.FC<NcertBookReaderProps> = ({
  classLevel,
  chapter,
  importantKeys,
  largeReadingText,
  viewMode: controlledViewMode,
  onViewModeChange,
  onToggleImportant,
  onJumpToSolution,
  onOpenExamples,
}) => {
  const [internalViewMode, setInternalViewMode] = useState<BookViewMode>('pages');
  const viewMode = controlledViewMode ?? internalViewMode;
  const setViewMode = (mode: BookViewMode) => {
    setInternalViewMode(mode);
    onViewModeChange?.(mode);
  };

  const [selectedPageIndex, setSelectedPageIndex] = useState<'all' | number>('all');
  const [revealedBookAnswers, setRevealedBookAnswers] = useState<Record<string, boolean>>({});
  const [hiddenExampleSolutions, setHiddenExampleSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedPageIndex('all');
    setRevealedBookAnswers({});
    setHiddenExampleSolutions({});
  }, [classLevel, chapter.number]);

  const bookInfo = useMemo(
    () => getOfficialNcertBookInfo(classLevel, chapter.number),
    [classLevel, chapter.number],
  );

  const chapterNcertExamples = useMemo(
    () => getNcertExamplesForChapter(classLevel, chapter),
    [classLevel, chapter],
  );

  const bookPages = useMemo(() => {
    const pages: {
      id: string;
      shortLabel: string;
      title: string;
      kind: 'theory' | 'visual' | 'exercise' | 'answers';
      exerciseIndex?: number;
    }[] = [
      {
        id: 'theory',
        shortLabel: '1. Theory & Examples',
        title: 'Concepts, Theorems & Solved Examples',
        kind: 'theory',
      },
      {
        id: 'visual',
        shortLabel: '2. Concept Visual',
        title: `Interactive Concept Visual · ${chapter.title}`,
        kind: 'visual',
      },
    ];

    chapter.exercises.forEach((ex, idx) => {
      pages.push({
        id: ex.id,
        shortLabel: `${pages.length + 1}. ${ex.label}`,
        title: ex.title,
        kind: 'exercise',
        exerciseIndex: idx,
      });
    });

    pages.push({
      id: 'answers',
      shortLabel: `${pages.length + 1}. Answers Key`,
      title: 'NCERT Back-of-Book Answers',
      kind: 'answers',
    });

    return pages;
  }, [chapter]);

  const readingTextClass = largeReadingText
    ? 'text-[17px] leading-[1.8]'
    : 'text-[15px] leading-[1.7]';

  const toScopedKey = (qId: string) => `${classLevel}:${qId}`;
  const showPage = (idx: number) => selectedPageIndex === 'all' || selectedPageIndex === idx;
  const isSinglePage = typeof selectedPageIndex === 'number';
  const currentNumericPage = isSinglePage ? selectedPageIndex : 0;

  return (
    <div className="space-y-5">
      {/* Unified Textbook Reader Toolbar */}
      <div className="no-print rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-0.5 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
              <button
                type="button"
                onClick={() => setViewMode('pages')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'pages'
                    ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                NCERT Book Pages ({bookPages.length})
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'pdf'
                    ? 'bg-white text-zinc-950 shadow-2xs dark:bg-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Official NCERT PDF
              </button>
            </div>

            {viewMode === 'pages' && (
              <a
                href="#visual-concept-anchor"
                onClick={() => setSelectedPageIndex('all')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                Interactive Visual
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={bookInfo.chapterPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              NCERT Ch. {chapter.number} PDF
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print NCERT book pages"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            >
              <Printer className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Page Flipper Strip inside Book Pages Mode */}
        {viewMode === 'pages' && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-3 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setSelectedPageIndex('all')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedPageIndex === 'all'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              All Book Pages
            </button>

            {bookPages.map((pg, idx) => (
              <button
                key={pg.id}
                type="button"
                onClick={() => setSelectedPageIndex(idx)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedPageIndex === idx
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {pg.shortLabel}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* OFFICIAL NCERT PDF VIEWER & DIRECT SOURCE LINKS */}
      {viewMode === 'pdf' && (
        <section className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-5">
          <div className="flex flex-col gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-zinc-800">
            <div>
              <div className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {bookInfo.bookTitle} · Code: {bookInfo.bookCode}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                Chapter {chapter.number}: {chapter.title} — Official NCERT Textbook
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                Open the exact government-published PDF chapter or back-of-book answers directly from NCERT’s official portal (ncert.nic.in).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={bookInfo.chapterPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Chapter PDF
              </a>
              <a
                href={bookInfo.answersPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                NCERT Answers PDF
              </a>
              <a
                href={bookInfo.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 whitespace-nowrap"
              >
                NCERT Portal
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400">
            Note: If your browser or NCERT’s server blocks embedded PDF frames below, click{' '}
            <a
              href={bookInfo.chapterPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-900 underline hover:text-emerald-700 dark:text-zinc-200"
            >
              Open Chapter PDF
            </a>{' '}
            to view or download the official file directly, or switch to{' '}
            <button
              type="button"
              onClick={() => setViewMode('pages')}
              className="font-semibold text-zinc-900 underline hover:text-emerald-700 dark:text-zinc-200"
            >
              NCERT Book Pages
            </button>{' '}
            for crisp in-app math typography, diagrams, exercise pages, and answers.
          </div>

          <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
            <iframe
              title={`Official NCERT PDF Class ${classLevel} Chapter ${chapter.number}`}
              src={bookInfo.chapterPdfUrl}
              className="h-[680px] w-full"
            />
          </div>
        </section>
      )}

      {/* BOOK PAGES VIEW */}
      {viewMode === 'pages' && (
        <div className="space-y-6">
          {/* PAGE 1: THEORY, THEOREMS, TABLES & SOLVED NCERT EXAMPLES */}
          {showPage(0) && (
            <article className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500 sm:px-7 dark:border-zinc-800 dark:text-zinc-400">
                <span>Mathematics · Class {classLevel}</span>
                <span>
                  Chapter {chapter.number} · {chapter.title} · Page 1
                </span>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {chapter.concepts.map((concept, idx) => {
                  const examplesList =
                    concept.examples ?? (concept.example ? [concept.example] : []);
                  return (
                    <section
                      key={concept.title}
                      id={`sec-${chapter.number}-${idx + 1}`}
                      className="scroll-mt-20 p-5 sm:p-7"
                    >
                      <div className="font-mono text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                        {chapter.number}.{idx + 1}
                      </div>
                      <h2 className="mt-1 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                        <MathText text={concept.title} />
                      </h2>
                      <p className={`mt-3 ${readingTextClass} text-zinc-700 dark:text-zinc-300`}>
                        <MathText text={concept.explanation} />
                      </p>

                      {concept.formula && (
                        <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 px-5 py-3.5 text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-100">
                          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            Key Theorem / Result
                          </div>
                          <MathText text={concept.formula} block />
                        </div>
                      )}

                      {concept.table && (
                        <div className="mt-5 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
                          <table className="w-full border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
                                {concept.table.headers.map((h) => (
                                  <th key={h} className="px-4 py-2.5">
                                    <MathText text={h} />
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                              {concept.table.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="px-4 py-2.5 text-zinc-700 dark:text-zinc-300"
                                    >
                                      <MathText text={cell} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {examplesList.length > 0 && (
                        <div className="mt-5 space-y-3">
                          {examplesList.map((ex, exIdx) => {
                            const exKey = `${chapter.number}-${idx}-${exIdx}`;
                            const isSolHidden = Boolean(hiddenExampleSolutions[exKey]);
                            return (
                              <div
                                key={exIdx}
                                className="rounded-lg border border-zinc-200 bg-zinc-50/80 p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-950/60"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                                    {ex.label ?? `Example ${idx + 1}.${exIdx + 1}`}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setHiddenExampleSolutions((prev) => ({
                                        ...prev,
                                        [exKey]: !prev[exKey],
                                      }))
                                    }
                                    className="no-print text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                                  >
                                    {isSolHidden ? 'Show Solution' : 'Practice Yourself'}
                                  </button>
                                </div>
                                <p
                                  className={`mt-2 ${readingTextClass} font-medium text-zinc-950 dark:text-zinc-100`}
                                >
                                  <MathText text={ex.prompt} />
                                </p>
                                {!isSolHidden && (
                                  <div className="mt-3 border-t border-zinc-200/80 pt-3 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                                      Solution:{' '}
                                    </span>
                                    <MathText text={ex.solution} />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}

                {chapterNcertExamples.length > 0 && (
                  <section className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                          NCERT Textbook Examples
                        </div>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                          Solved Examples · Chapter {chapter.number}
                        </h3>
                      </div>
                      {onOpenExamples && (
                        <button
                          type="button"
                          onClick={onOpenExamples}
                          className="no-print inline-flex items-center gap-1 text-xs font-medium text-zinc-800 underline underline-offset-4 hover:text-emerald-700 dark:text-zinc-200"
                        >
                          Open Interactive Examples View
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    <div className="mt-4 space-y-3">
                      {chapterNcertExamples.map((ex) => {
                        const exKey = `book-${ex.id}`;
                        const isSolHidden = Boolean(hiddenExampleSolutions[exKey]);
                        return (
                          <div
                            key={ex.id}
                            className="rounded-lg border border-zinc-200 bg-zinc-50/80 p-4 sm:p-5 dark:border-zinc-800 dark:bg-zinc-950/60"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                                {ex.number} · {ex.topic}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setHiddenExampleSolutions((prev) => ({
                                    ...prev,
                                    [exKey]: !prev[exKey],
                                  }))
                                }
                                className="no-print text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                              >
                                {isSolHidden ? 'Show Solution' : 'Practice Yourself'}
                              </button>
                            </div>
                            <p
                              className={`mt-2 ${readingTextClass} font-medium text-zinc-950 dark:text-zinc-100`}
                            >
                              <MathText text={ex.question} />
                            </p>
                            {!isSolHidden && (
                              <div className="solution-math mt-3 space-y-2 border-t border-zinc-200/80 pt-3 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                                {ex.steps.map((step, sIdx) => (
                                  <div key={sIdx}>
                                    <MathText text={step} />
                                  </div>
                                ))}
                                <div className="pt-1 font-medium text-emerald-800 dark:text-emerald-300">
                                  Answer: <MathText text={ex.answer} />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {chapter.formulas.length > 0 && (
                  <section className="p-5 sm:p-7">
                    <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      Summary of Key Formulas · Chapter {chapter.number}
                    </h3>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {chapter.formulas.map((f) => (
                        <div
                          key={f.name}
                          className="rounded-lg border border-zinc-200/80 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                        >
                          <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                            {f.name}
                          </div>
                          <div className="mt-1.5 overflow-x-auto text-sm text-zinc-950 dark:text-zinc-100">
                            <MathText text={`$${f.expression}$`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </article>
          )}

          {/* PAGE 2: INTERACTIVE VISUAL CONCEPT LAB */}
          {showPage(1) && (
            <section
              id="visual-concept-anchor"
              className="no-print scroll-mt-20 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500 sm:px-7 dark:border-zinc-800 dark:text-zinc-400">
                <span>Interactive Concept Lab · Class {classLevel}</span>
                <span>Chapter {chapter.number} · Page 2</span>
              </div>
              <div className="p-5 sm:p-7">
                <div className="mb-5">
                  <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    Interactive Visual Explorer · {chapter.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Adjust sliders and test NCERT cases directly to see how geometric and algebraic properties change in real time.
                  </p>
                </div>
                <InteractiveVisualizer id={chapter.visualizer} />
              </div>
            </section>
          )}

          {/* PAGES 3..N-1: EXERCISE QUESTION PAGES */}
          {chapter.exercises.map((ex, exIdx) => {
            const pageNum = exIdx + 2;
            if (!showPage(pageNum)) return null;

            return (
              <article
                key={ex.id}
                className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500 sm:px-7 dark:border-zinc-800 dark:text-zinc-400">
                  <span>Mathematics · Class {classLevel}</span>
                  <span>
                    {ex.label} · Page {pageNum + 1}
                  </span>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="flex flex-col gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
                    <div>
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        NCERT Exercise {ex.label}
                      </div>
                      <h2 className="mt-0.5 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                        {ex.title}
                      </h2>
                      <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                        {ex.topicSummary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToSolution(ex.id)}
                      className="no-print inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white whitespace-nowrap shrink-0"
                    >
                      Open All {ex.label} Solutions
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <ol className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                    {ex.questions.map((q) => {
                      const isAnsVisible = Boolean(revealedBookAnswers[q.id]);
                      const isImportant = importantKeys.includes(toScopedKey(q.id));
                      const paragraphs = q.question.split('\n');

                      return (
                        <li key={q.id} className="py-5 first:pt-5 last:pb-2">
                          <div className="flex items-start gap-3.5">
                            <span className="font-mono text-sm font-bold tabular-nums text-zinc-900 dark:text-zinc-100 pt-0.5 shrink-0 min-w-[2.2rem]">
                              {q.number}.
                            </span>

                            <div className="min-w-0 flex-1">
                              <div
                                className={`${
                                  q.figure ? 'grid gap-5 md:grid-cols-[1fr_240px] items-start' : ''
                                }`}
                              >
                                <div className={`space-y-1.5 ${readingTextClass} text-zinc-900 dark:text-zinc-100`}>
                                  {paragraphs.map((line, lineIdx) => (
                                    <div key={lineIdx}>
                                      <MathText text={line} />
                                    </div>
                                  ))}
                                </div>

                                {q.figure && <QuestionFigure id={q.figure} variant="question" />}
                              </div>

                              {isAnsVisible && (
                                <div className="mt-3 rounded-lg bg-emerald-50/80 px-3.5 py-2 text-xs font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
                                  <span className="font-semibold">NCERT Answer: </span>
                                  <MathText text={q.answer} />
                                </div>
                              )}

                              <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onJumpToSolution(ex.id, q.id)}
                                  className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                                >
                                  Step-by-Step Solution
                                  <ArrowRight className="h-3 w-3" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedBookAnswers((prev) => ({
                                      ...prev,
                                      [q.id]: !prev[q.id],
                                    }))
                                  }
                                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                >
                                  {isAnsVisible ? (
                                    <>
                                      <EyeOff className="h-3 w-3" />
                                      Hide Answer
                                    </>
                                  ) : (
                                    <>
                                      <Eye className="h-3 w-3" />
                                      Check Answer
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => onToggleImportant(q.id)}
                                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                                    isImportant
                                      ? 'text-amber-700 dark:text-amber-400'
                                      : 'text-zinc-500 hover:text-amber-700 dark:text-zinc-400 dark:hover:text-amber-300'
                                  }`}
                                >
                                  <Star
                                    className="h-3 w-3"
                                    fill={isImportant ? 'currentColor' : 'none'}
                                  />
                                  {isImportant ? 'Important' : 'Star'}
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </article>
            );
          })}

          {/* FINAL PAGE: NCERT BACK-OF-BOOK ANSWERS APPENDIX */}
          {showPage(bookPages.length - 1) && (
            <article className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500 sm:px-7 dark:border-zinc-800 dark:text-zinc-400">
                <span>Mathematics · Class {classLevel}</span>
                <span>
                  Answers · Chapter {chapter.number} · Page {bookPages.length}
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <div>
                    <h2 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      ANSWERS — Chapter {chapter.number}: {chapter.title}
                    </h2>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      Click any question number below to open its full board-style step-by-step solution.
                    </p>
                  </div>
                  <a
                    href={bookInfo.answersPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-zinc-800 underline underline-offset-4 hover:text-emerald-700 dark:text-zinc-200"
                  >
                    Official NCERT Answers PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-6 space-y-6">
                  {chapter.exercises.map((ex) => (
                    <section key={ex.id}>
                      <h3 className="font-display text-sm font-bold uppercase tracking-wide text-zinc-800 dark:text-zinc-200">
                        {ex.title}
                      </h3>
                      <div className="mt-2.5 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                        {ex.questions.map((q) => (
                          <div
                            key={q.id}
                            className="flex items-baseline gap-2.5 border-b border-zinc-100 pb-2 text-sm dark:border-zinc-800/70"
                          >
                            <button
                              type="button"
                              onClick={() => onJumpToSolution(ex.id, q.id)}
                              title={`Open full solution for Q${q.number}`}
                              className="font-mono text-xs font-bold tabular-nums text-zinc-800 underline underline-offset-2 hover:text-emerald-700 dark:text-zinc-200 dark:hover:text-emerald-400 shrink-0"
                            >
                              {q.number}.
                            </button>
                            <div className="min-w-0 text-zinc-700 dark:text-zinc-300">
                              <MathText text={q.answer} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* Page-by-Page Prev/Next Controls when viewing a single page */}
          {isSinglePage && (
            <div className="no-print flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentNumericPage <= 0}
                onClick={() => {
                  setSelectedPageIndex(Math.max(0, currentNumericPage - 1));
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous Book Page
              </button>
              <span className="font-mono text-xs tabular-nums text-zinc-500">
                Page {currentNumericPage + 1} of {bookPages.length}
              </span>
              <button
                type="button"
                disabled={currentNumericPage >= bookPages.length - 1}
                onClick={() => {
                  setSelectedPageIndex(Math.min(bookPages.length - 1, currentNumericPage + 1));
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
              >
                Next Book Page
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
