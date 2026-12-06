import type {ChapterData, ClassLevel, TutorialModule} from '../types/ncert';
import {CLASS_09_10_TUTORIALS, type TutorialBlueprint} from './tutorials/class09_10';
import {CLASS_11_12_TUTORIALS} from './tutorials/class11_12';
import {TUTORIAL_PLAYBOOKS} from './tutorials/playbooks';

const ALL_TUTORIAL_BLUEPRINTS: Record<string, TutorialBlueprint[]> = {
  ...CLASS_09_10_TUTORIALS,
  ...CLASS_11_12_TUTORIALS,
};

export function getTutorialsForChapter(
  classLevel: ClassLevel,
  chapter: ChapterData,
): TutorialModule[] {
  const key = `${classLevel}:${chapter.number}`;
  const blueprints = ALL_TUTORIAL_BLUEPRINTS[key] ?? [];

  return blueprints.map((bp, idx) => {
    const pb = TUTORIAL_PLAYBOOKS[`${key}:${idx}`];
    return {
      id: `tut-${classLevel}-${chapter.number}-${idx + 1}`,
      title: bp.title,
      simpleIdea: bp.simpleIdea,
      howToSteps: bp.howToSteps,
      watchOut: bp.watchOut,
      walkthrough: bp.walkthrough,
      quickCheck: bp.quickCheck,
      includeVisualizer: bp.includeVisualizer,
      solvableTargets: bp.targets,
      questionTypes: pb?.questionTypes,
      checklist: pb?.checklist,
    };
  });
}
