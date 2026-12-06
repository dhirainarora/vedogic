import {ArrowRight, BookOpen, X} from 'lucide-react';
import React, {useEffect, useMemo} from 'react';
import type {ChapterData, ClassLevel, QuestionItem, StudyTab} from '../types/ncert';
import {MathText} from './MathText';

interface ChapterQuickPreviewModalProps {
  chapter: ChapterData | null;
  classLevel: ClassLevel;
  onClose: () => void;
  onOpenChapter: (tab: StudyTab, exerciseId?: string) => void;
}

interface PreviewQuestionEntry {
  exerciseId: string;
  exerciseLabel: string;
  question: QuestionItem;
}

export const ChapterQuickPreviewModal: React.FC<ChapterQuickPreviewModalProps> = ({
  chapter,
  classLevel,
  onClose,
  onOpenChapter,
}) => {
  useEffect(() => {
    if (!chapter) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [chapter, onClose]);

  const {previewQuestions, totalQuestions, firstExerciseId} = useMemo(() => {
    if (!chapter) {
      return {
        previewQuestions: [] as PreviewQuestionEntry[],
        totalQuestions: 0,
        firstExerciseId: undefined as string | undefined,
      };
    }

    const collected: PreviewQuestionEntry[] = [];
    let total = 0;

    for (const ex of chapter.exercises) {
      total += ex.questions.length;
      for (const q of ex.questions) {
        if (collected.length < 3) {
          collected.push({
            exerciseId: ex.id,
            exerciseLabel: ex.label,
            question: q,
          });
        }
      }
    }

    return {
      previewQuestions: collected,
      totalQuestions: total,
      firstExerciseId: chapter.exercises[0]?.id,
    };
  }, [chapter]);

  if (!chapter) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-5 py-4 sm:px-6 dark:border-zinc-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="text-blue-600 dark:text-blue-400">
                Class {classLevel} · Chapter {String(chapter.number).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{chapter.unit}</span>
            </div>
            <h2
              id="quick-preview-title"
              className="mt-1 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance"
            >
              {chapter.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick preview"
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-6">
          {/* Chapter Summary */}
          <div>
            <div className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
              Chapter Summary
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              <MathText text={chapter.summary} />
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-mono tabular-nums">
                {chapter.exercises.length}{' '}
                {chapter.exercises.length === 1 ? 'exercise' : 'exercises'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalQuestions} questions</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{chapter.formulas.length} key formulas</span>
            </div>
          </div>

          {/* First Three Exercise Questions */}
          <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                First 3 Exercise Questions
              </h3>
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                Showing {previewQuestions.length} of {totalQuestions}
              </span>
            </div>

            {previewQuestions.length === 0 ? (
              <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-400">
                No exercise questions available for this chapter yet.
              </div>
            ) : (
              <div className="mt-3 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/40 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/40">
                {previewQuestions.map(({exerciseId, exerciseLabel, question}, idx) => {
                  const subParts = question.subParts ?? [];
                  const visibleSubParts = subParts.slice(0, 3);
                  const hiddenCount = subParts.length - visibleSubParts.length;

                  return (
                    <div key={`${exerciseId}-${question.id}-${idx}`} className="p-4">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 font-medium text-blue-600 dark:text-blue-400">
                          <span>{exerciseLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">Q{question.number}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenChapter('exercises', exerciseId);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
                        >
                          View solution
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="mt-2 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">
                        <MathText text={question.question} />
                      </div>

                      {visibleSubParts.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5 border-t border-zinc-200/70 pt-2.5 text-xs text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                          {visibleSubParts.map((part) => (
                            <li key={part.label} className="flex items-start gap-2">
                              <span className="font-mono font-semibold text-zinc-500 dark:text-zinc-400 shrink-0">
                                {part.label}
                              </span>
                              <span className="min-w-0 leading-relaxed">
                                <MathText text={part.prompt} />
                              </span>
                            </li>
                          ))}
                          {hiddenCount > 0 && (
                            <li className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                              +{hiddenCount} more {hiddenCount === 1 ? 'part' : 'parts'} inside chapter
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:px-6 dark:border-zinc-800 dark:bg-zinc-950/60">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 whitespace-nowrap shrink-0"
          >
            Close
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {firstExerciseId && (
              <button
                type="button"
                onClick={() => {
                  onOpenChapter('exercises', firstExerciseId);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-blue-400 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
              >
                Open Exercises
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onOpenChapter('tutorials');
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open Chapter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
