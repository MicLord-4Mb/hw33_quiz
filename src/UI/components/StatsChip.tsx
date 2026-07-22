import React from 'react';

interface StatsChipProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
}

export const StatsChip: React.FC<StatsChipProps> = ({ label, value, icon }) => {
  return (
    <div className="flex items-center gap-2 bg-surface-container-highest px-3 py-1.5 rounded-full border border-outline-variant shadow-sm">
      {icon && <span className="text-primary">{icon}</span>}
      <span className="text-label-md text-on-surface-variant uppercase tracking-wider font-bold">
        {label}
      </span>
      <span className="text-body-md font-bold text-on-surface">
        {value}
      </span>
    </div>
  );
};
