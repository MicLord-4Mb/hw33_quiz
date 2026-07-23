import React from 'react';

interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ current, total }) => {
  const percentage = current > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="w-full flex items-center gap-sm">
      <div className="flex-1 bg-surface-container-high h-2 rounded-full overflow-hidden">
        <div
          className="bg-primary h-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-label-lg text-on-surface font-bold min-w-[3rem] text-right">
        {current}/{total}
      </span>
    </div>
  );
};
