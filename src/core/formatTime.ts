export const formatTime = (totalSeconds: number): string => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  const padMin = minutes.toString().padStart(2, '0');
  const padSec = remainingSeconds.toString().padStart(2, '0');

  return `${padMin}:${padSec}`;
};
