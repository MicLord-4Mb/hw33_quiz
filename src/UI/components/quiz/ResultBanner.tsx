interface ResultBannerProps {
  isCorrect: boolean;
  score: number;
}

const BANNER_CONFIG = {
  correct: {
    wrapper: 'bg-success-light border-success',
    iconBg: 'bg-success',
    icon: 'celebration',
    titleColor: 'text-success',
    title: 'Correct!',
    subtitleColor: 'text-success/80',
    subtitle: 'You earned +10 points',
  },
  incorrect: {
    wrapper: 'bg-danger-light border-danger',
    iconBg: 'bg-danger',
    icon: 'cancel',
    titleColor: 'text-danger',
    title: 'Incorrect!',
    subtitleColor: 'text-danger/80',
    subtitle: 'Better luck next time',
  },
} as const;

export const ResultBanner = ({ isCorrect, score }: ResultBannerProps) => {
  const config = isCorrect ? BANNER_CONFIG.correct : BANNER_CONFIG.incorrect;

  return (
    <div
      className={`border p-md rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-bottom-4 duration-300 ${config.wrapper}`}
    >
      <div className="flex items-center gap-md">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${config.iconBg}`}>
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            {config.icon}
          </span>
        </div>

        <div>
          <p className={`text-headline-md font-bold ${config.titleColor}`}>
            {config.title}
          </p>
          <p className={`text-label-md ${config.subtitleColor}`}>
            {config.subtitle}
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-label-md text-outline uppercase tracking-widest">Score</p>
        <p className="text-headline-md font-bold text-primary">{score}</p>
      </div>
    </div>
  );
};