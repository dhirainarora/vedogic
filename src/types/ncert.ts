export type ClassLevel = '9' | '10' | '11' | '12';

export type UnitName = string;

export type VisualizerId =
  | 'venn'
  | 'function-graphs'
  | 'unit-circle'
  | 'argand'
  | 'number-line'
  | 'counting-slots'
  | 'pascal'
  | 'gp-series'
  | 'straight-line'
  | 'conics'
  | 'axes-3d'
  | 'derivative'
  | 'statistics'
  | 'probability'
  | 'number-system'
  | 'polynomial-zeros'
  | 'linear-pair'
  | 'triangle-angles'
  | 'circle-chords'
  | 'heron-triangle'
  | 'mensuration-3d'
  | 'quadratic-roots'
  | 'ap-sequence'
  | 'trig-heights'
  | 'inverse-trig'
  | 'matrices-det'
  | 'definite-integral'
  | 'vector-3d'
  | 'lpp-region';

export type QuestionFigureId =
  | 'sqrt5-numberline'
  | 'cartesian-plane'
  | 'parallel-transversal-angles'
  | 'isosceles-angle-bisectors'
  | 'midpoint-quadrilateral'
  | 'circle-central-inscribed'
  | 'equilateral-signal-board'
  | 'cone-dimensions'
  | 'parabola-zeros'
  | 'linear-system-intersect'
  | 'bpt-trapezium-diagonals'
  | 'section-formula-segment'
  | 'trig-right-triangle'
  | 'broken-tree-elevation'
  | 'circumscribed-quadrilateral'
  | 'circle-sector-segment'
  | 'capsule-cylinder-hemispheres'
  | 'venn-sets-ab'
  | 'trig-quadrant-3'
  | 'triangle-median-coord'
  | 'ellipse-major-minor'
  | 'tin-box-cutout'
  | 'ellipse-area-shaded'
  | 'vector-projection'
  | 'lpp-feasible-corner';

export interface AlternateSolution {
  title: string;
  whenToUse?: string;
  steps: string[];
  answer?: string;
}

export interface SubPartSolution {
  label: string;
  prompt: string;
  given?: string;
  formulaUsed?: string;
  steps: string[];
  answer: string;
  alternateSolution?: AlternateSolution;
}

export interface QuestionItem {
  id: string;
  number: string;
  question: string;
  figure?: QuestionFigureId;
  solutionFigure?: QuestionFigureId;
  hint?: string;
  given?: string;
  formulaUsed?: string;
  steps: string[];
  answer: string;
  alternateSolution?: AlternateSolution;
  subParts?: SubPartSolution[];
}

export interface ExerciseData {
  id: string;
  label: string;
  title: string;
  topicSummary: string;
  questions: QuestionItem[];
}

export interface ConceptTable {
  headers: string[];
  rows: string[][];
}

export interface ConceptExample {
  label?: string;
  prompt: string;
  given?: string;
  formulaUsed?: string;
  steps?: string[];
  answer?: string;
  solution: string;
}

export interface ConceptBlock {
  title: string;
  explanation: string;
  formula?: string;
  table?: ConceptTable;
  example?: ConceptExample;
  examples?: ConceptExample[];
}

export interface FormulaQuickRef {
  name: string;
  expression: string;
}

export type StudyTab = 'tutorials' | 'examples' | 'exercises' | 'concepts';

export type ThemeMode = 'light' | 'paper' | 'dark';

export interface TutorialTarget {
  exerciseId: string;
  exerciseLabel: string;
  questionNumbers: string[];
  goalLabel: string;
}

export interface TutorialQuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TutorialWalkthrough {
  prompt: string;
  steps: string[];
  answer: string;
}

export interface TutorialPattern {
  whenYouSee: string;
  doThis: string;
}

export interface TutorialQuestionType {
  pattern: string;
  clue: string;
  strategy: string;
}

export interface TutorialModule {
  id: string;
  title: string;
  simpleIdea: string;
  howToSteps: string[];
  watchOut: string;
  walkthrough: TutorialWalkthrough;
  quickCheck: TutorialQuickCheck;
  includeVisualizer?: boolean;
  solvableTargets: TutorialTarget[];
  questionTypes?: TutorialQuestionType[];
  checklist?: string[];
}

export interface NcertExampleItem {
  id: string;
  number: string;
  topic: string;
  difficulty: 'Foundation' | 'Standard' | 'Exam Favorite';
  question: string;
  given?: string;
  toFind?: string;
  formulaUsed?: string;
  steps: string[];
  answer: string;
  keyTakeaway: string;
  alternateMethod?: AlternateSolution;
  tutorialIndex?: number;
}

export interface ChapterData {
  number: number;
  slug: string;
  title: string;
  unit: UnitName;
  summary: string;
  rationalisationNote: string;
  visualizer: VisualizerId;
  formulas: FormulaQuickRef[];
  concepts: ConceptBlock[];
  tutorials?: TutorialModule[];
  exercises: ExerciseData[];
}

export interface SubjectCardInfo {
  id: string;
  name: string;
  code: string;
  stream: string;
  status: 'available' | 'coming-soon';
  editionNote: string;
  chapterCountLabel: string;
}

export interface ClassCatalog {
  level: ClassLevel;
  title: string;
  subtitle: string;
  subjects: SubjectCardInfo[];
}

export interface RationalisationChangeItem {
  oldChapter: string;
  newChapter: string;
  title: string;
  status: 'Retained' | 'Updated' | 'Removed';
  details: string;
}
