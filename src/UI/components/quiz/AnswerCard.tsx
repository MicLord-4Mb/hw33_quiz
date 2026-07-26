import React from 'react';
import type { AnswerState } from '../../../core/types';

interface AnswerCardProps {
  text: string;
  state?: AnswerState;
  onClick?: () => void;
  disabled?: boolean;
}

const BASE_STYLES = "w-full text-left p-md rounded-lg border transition-all duration-200 text-body-lg font-medium shadow-card flex justify-between items-center";

const STATE_STYLES: Record<NonNullable<AnswerState>, string> = {
  default: "bg-white border-outline-variant text-on-surface hover:bg-surface-container-low hover:border-primary hover:shadow-card-active",
  hover: "border-2 border-primary bg-surface-container-low text-primary shadow-card-active ring-2 ring-primary/20",
  correct: "border-success bg-success-light text-on-surface shadow-card-pressed",
  incorrect: "border-danger bg-danger-light text-on-surface shadow-card-pressed"
};

const CorrectIcon = () => (
  <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const IncorrectIcon = () => (
  <svg className="w-6 h-6 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const AnswerCard: React.FC<AnswerCardProps> = ({
  text,
  state = 'default',
  onClick,
  disabled = false
}) => {
  const disabledStyles = disabled ? 'opacity-70 cursor-not-allowed hover:bg-white hover:border-outline-variant hover:shadow-card' : '';

  return (
    <button
      className={`${BASE_STYLES} ${STATE_STYLES[state]} ${disabledStyles}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{text}</span>
      {state === 'correct' && <CorrectIcon />}
      {state === 'incorrect' && <IncorrectIcon />}
    </button>
  );
};
