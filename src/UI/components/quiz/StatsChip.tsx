interface StatsChipProps {
  label: string;
  value: string | number;
  icon?: string;
  iconColorClass?: string;
}

export const StatsChip = ({
  label,
  value,
  icon,
  iconColorClass = "text-primary"
}: StatsChipProps) => {
  return (
    <div className="bg-surface-container-low p-md rounded-lg flex items-center gap-base">
      {icon && <span className={`material-symbols-outlined ${iconColorClass}`}>{icon}</span>}
      <div>
        <p className="text-label-md text-outline">{label}</p>
        <p className="text-body-md font-bold text-on-surface">{value}</p>
      </div>
    </div>
  );
};
