interface HeaderProps {
  score: number;
  onOpenAuth: () => void;
  onOpenSettings: () => void;
}

export const Header = ({ score, onOpenAuth, onOpenSettings }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-lg h-16 bg-surface shadow-sm border-b border-outline-variant/20">
      <div className="flex items-center gap-base">
        <span className="text-headline-md font-bold text-primary">City Guess</span>
      </div>
      <div className="flex items-center gap-md">
        <div className="flex items-center gap-xs bg-surface-container px-sm py-xs rounded-full">
          <span className="material-symbols-outlined text-primary text-[18px]">workspace_premium</span>
          <span className="text-label-lg font-bold text-on-surface">Score: {score}</span>
        </div>
        <div className="flex gap-base">
          <button 
            onClick={onOpenAuth}
            className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-base rounded-full transition-colors"
          >
            account_circle
          </button>
          <button 
            onClick={onOpenSettings}
            className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-base rounded-full transition-colors"
          >
            settings
          </button>
        </div>
      </div>
    </header>
  );
};
