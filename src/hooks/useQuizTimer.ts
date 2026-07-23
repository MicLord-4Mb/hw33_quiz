import { useState, useEffect, useCallback } from 'react';
import { formatTime } from '../core/formatTime.ts';
import type { UseQuizTimerReturn } from '../core/types.ts';

export const useQuizTimer = (initialSeconds = 0): UseQuizTimerReturn => {
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const startTimer = useCallback(() => {
    setIsRunning(true);
  }, []);

  const stopTimer = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    setSeconds(0);
    setIsRunning(false);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  return {
    seconds,
    formattedTime: formatTime(seconds),
    isRunning,
    startTimer,
    stopTimer,
    resetTimer,
  };
};
