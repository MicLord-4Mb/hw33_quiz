import { useCallback } from 'react';
import type { QuizStats, UseQuizStatsReturn } from '../core/types.ts';
import { useUser } from '../context/UserContext.tsx';
import { DEFAULT_QUIZ_STATS } from '../core/constants.ts';

export const useQuizStats = (): UseQuizStatsReturn => {
  const { currentUser, updateUserStats, resetUserStats } = useUser();

  const stats: QuizStats = currentUser?.gameStats || { ...DEFAULT_QUIZ_STATS };

  const recordAnswer = useCallback((isCorrect: boolean) => {
    if (!currentUser) return;

    const nextStats: QuizStats = {
      totalAnswered: stats.totalAnswered + 1,
      correctAnswers: isCorrect ? stats.correctAnswers + 1 : stats.correctAnswers,
      streak: isCorrect ? stats.streak + 1 : 0,
    };

    updateUserStats(nextStats);
  }, [currentUser, stats, updateUserStats]);

  const resetStats = useCallback(() => {
    resetUserStats();
  }, [resetUserStats]);

  return {
    stats,
    recordAnswer,
    resetStats,
  };
};
