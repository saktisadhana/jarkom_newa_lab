import { QUESTIONS_EASY } from './questionsEasy';
import { QUESTIONS_MEDIUM } from './questionsMedium';
import { QUESTIONS_HARD } from './questionsHard';
import { QUESTIONS_HOTS } from './questionsHots';
import type { JarkomQuestion } from '../types/jarkom';

export const ALL_QUESTIONS: JarkomQuestion[] = [
  ...QUESTIONS_EASY,
  ...QUESTIONS_MEDIUM,
  ...QUESTIONS_HARD,
  ...QUESTIONS_HOTS,
];
