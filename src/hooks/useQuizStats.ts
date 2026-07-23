import { useState, useCallback } from 'react';
import type { QuizStats, UseQuizStatsReturn } from '../core/types.ts';
import { loadQuizStats, saveQuizStats } from '../core/storage.ts';
import { DEFAULT_QUIZ_STATS } from '../core/constants.ts';

export const useQuizStats = (): UseQuizStatsReturn => {
  const [stats, setStats] = useState<QuizStats>(() => loadQuizStats());

  const recordAnswer = useCallback((isCorrect: boolean) => {
    setStats((prevStats) => {
      const nextStats: QuizStats = {
        totalAnswered: prevStats.totalAnswered + 1,
        correctAnswers: isCorrect ? prevStats.correctAnswers + 1 : prevStats.correctAnswers,
        streak: isCorrect ? prevStats.streak + 1 : 0,
      };
      saveQuizStats(nextStats);
      return nextStats;
    });
  }, []);

  const resetStats = useCallback(() => {
    const freshStats: QuizStats = { ...DEFAULT_QUIZ_STATS };
    saveQuizStats(freshStats);
    setStats(freshStats);
  }, []);

  return {
    stats,
    recordAnswer,
    resetStats,
  };
};
