import type {ChapterData, ClassLevel} from '../types/ncert';
import {CLASS_11_MATHS_CHAPTERS} from './chapters';
import {CLASS_09_MATHS_CHAPTERS} from './class09';
import {CLASS_10_MATHS_CHAPTERS} from './class10';
import {CLASS_12_MATHS_CHAPTERS} from './class12';

export const MATHS_CHAPTERS_BY_CLASS: Record<ClassLevel, ChapterData[]> = {
  '9': CLASS_09_MATHS_CHAPTERS,
  '10': CLASS_10_MATHS_CHAPTERS,
  '11': CLASS_11_MATHS_CHAPTERS,
  '12': CLASS_12_MATHS_CHAPTERS,
};
