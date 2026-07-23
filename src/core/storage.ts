import { DEFAULT_QUIZ_STATS, QUIZ_STATS_STORAGE_KEY } from './constants.ts';
import type { QuizStats } from './types.ts';



// TODO: check is it necessary and check proper validation...
const isValidQuizStats = (data: unknown): data is QuizStats => {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const candidate = data as Record<string, unknown>;

  return (
    typeof candidate.totalAnswered === 'number' &&
    typeof candidate.correctAnswers === 'number' &&
    typeof candidate.streak === 'number' &&
    Number.isInteger(candidate.totalAnswered) && candidate.totalAnswered >= 0 &&
    Number.isInteger(candidate.correctAnswers) && candidate.correctAnswers >= 0 &&
    Number.isInteger(candidate.streak) && candidate.streak >= 0
  );
};

export const saveQuizStats = (stats: QuizStats): void => {
  try {
    const serialized = JSON.stringify(stats);
    localStorage.setItem(QUIZ_STATS_STORAGE_KEY, serialized);
  } catch (error) {
    console.warn('Failed to save quiz stats to localStorage:', error);
  }
};

export const loadQuizStats = (): QuizStats => {
  try {
    const rawData = localStorage.getItem(QUIZ_STATS_STORAGE_KEY);
    if (!rawData) {
      return { ...DEFAULT_QUIZ_STATS };
    }

    const parsedData: unknown = JSON.parse(rawData);

    if (isValidQuizStats(parsedData)) {
      return parsedData;
    }

    console.warn('Corrupted or invalid quiz stats in localStorage. Reinitializing defaults.');
    saveQuizStats({ ...DEFAULT_QUIZ_STATS });
    return { ...DEFAULT_QUIZ_STATS };
  } catch (error) {
    console.warn('Error reading quiz stats from localStorage. Reinitializing defaults:', error);
    saveQuizStats({ ...DEFAULT_QUIZ_STATS });
    return { ...DEFAULT_QUIZ_STATS };
  }
};
