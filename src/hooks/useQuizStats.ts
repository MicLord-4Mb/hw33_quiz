import {useCallback, useMemo} from 'react';
import type { QuizStats, UseQuizStatsReturn } from '../core/types.ts';
import { useUser } from '../context/useUser.ts';
import { DEFAULT_QUIZ_STATS } from '../core/constants.ts';

export const useQuizStats = (): UseQuizStatsReturn => {
  const { currentUser, updateUserStats, clearUserStats } = useUser();

  const stats: QuizStats = useMemo( () => {
    return currentUser?.gameStats || {...DEFAULT_QUIZ_STATS};
  }, [currentUser?.gameStats]);

  const recordAnswer = useCallback(
    (isCorrect: boolean) => {
      if (!currentUser) return;

    const nextStats: QuizStats = {
      totalAnswered: stats.totalAnswered + 1,
      correctAnswers: isCorrect ? stats.correctAnswers + 1 : stats.correctAnswers,
      streak: isCorrect ? stats.streak + 1 : 0,
    };

    updateUserStats(nextStats);
  }, [currentUser, stats, updateUserStats]);

  const resetStats = useCallback(() => {
    clearUserStats();
  }, [clearUserStats]);

  return {
    stats,
    recordAnswer,
    resetStats,
  };
};
