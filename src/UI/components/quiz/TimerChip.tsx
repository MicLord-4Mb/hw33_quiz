import React, { useEffect, useState } from 'react';
import { formatTime } from '../../../core/formatTime.ts';
import { StatsChip } from './StatsChip.tsx';

interface TimerChipProps {
  isRunning: boolean;
  userId?: string | null;
}

export const TimerChip: React.FC<TimerChipProps> = ({ isRunning, userId }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    setSeconds(0);
  }, [userId]);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  return (
    <StatsChip
      icon="timer"
      label="Time"
      value={formatTime(seconds)}
      iconColorClass="text-primary"
    />
  );
};
