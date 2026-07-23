import React from 'react';

export type AnswerState = 'default' | 'hover' | 'correct' | 'incorrect';

interface AnswerCardProps {
  text: string;
  state?: AnswerState;
  onClick?: () => void;
  disabled?: boolean;
}

export const AnswerCard: React.FC<AnswerCardProps> = ({
  text,
  state = 'default',
  onClick,
  disabled = false
}) => {
  const baseStyles = "w-full text-left p-md rounded-lg border transition-all duration-200 text-body-lg font-medium shadow-card flex justify-between items-center";

  let stateStyles = "";

  switch (state) {
    case 'correct':
      stateStyles = "border-success bg-success-light text-on-surface shadow-card-pressed";
      break;
    case 'incorrect':
      stateStyles = "border-danger bg-danger-light text-on-surface shadow-card-pressed";
      break;
    case 'hover':
      stateStyles = "border-2 border-primary bg-surface-container-low text-primary shadow-card-active ring-2 ring-primary/20";
      break;
    case 'default':
    default:
      stateStyles = "bg-white border-outline-variant text-on-surface hover:bg-surface-container-low hover:border-primary hover:shadow-card-active";
      break;
  }

  return (
    <button
      className={`${baseStyles} ${stateStyles} ${disabled ? 'opacity-70 cursor-not-allowed hover:bg-white hover:border-outline-variant hover:shadow-card' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{text}</span>
      {state === 'correct' && (
        <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )}
      {state === 'incorrect' && (
        <svg className="w-6 h-6 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
    </button>
  );
};
