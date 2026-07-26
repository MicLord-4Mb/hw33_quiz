import { AnswerCard } from './AnswerCard';
import { Button } from '../common/Button';
import { ResultBanner } from './ResultBanner';
import type { AnswerState, City } from '../../../core/types';

interface QuestionPanelProps {
  options: City[];
  correctCity?: City;
  selectedAnswer: string | null;
  isAnswered: boolean;
  isLoading: boolean;
  score: number;
  onSelect: (option: City) => void;
  onSubmit: () => void;
  onNext: () => void;
}

export const QuestionPanel = ({
  options,
  correctCity,
  selectedAnswer,
  isAnswered,
  isLoading,
  score,
  onSelect,
  onSubmit,
  onNext,
}:QuestionPanelProps) => {
  const isCorrect = selectedAnswer === correctCity;

  return (
    <div className="lg:col-span-5 flex flex-col gap-md">
      <div className="bg-surface-container-lowest p-md md:p-lg rounded-xl shadow-card border border-outline-variant flex flex-col h-full">
        <h2 className="text-headline-md font-bold text-on-surface mb-lg">
          Which city is shown in the picture?
        </h2>

        <div className="grid grid-cols-1 gap-sm mb-lg">
          {options.map((option) => {
            let state: AnswerState = 'default';

            if (isAnswered && correctCity) {
              if (option === correctCity) state = 'correct';
              else if (option === selectedAnswer) state = 'incorrect';
              else state = 'default';
            } else if (selectedAnswer === option) {
              state = 'hover';
            }

            return (
              <AnswerCard
                key={option}
                text={option}
                state={state}
                onClick={() => onSelect(option as City)}
                disabled={isAnswered || isLoading}
              />
            );
          })}
        </div>

        <div className="mt-auto pt-lg border-t border-outline-variant flex flex-col gap-md">
          {isAnswered && correctCity && (
            <ResultBanner
              isCorrect={isCorrect}
              score={score}
            />
          )}

          {!isAnswered ? (
            <Button
              onClick={onSubmit}
              disabled={!selectedAnswer || isLoading}
              className="w-full"
            >
              Submit Answer
            </Button>
          ) : (
            <Button
              onClick={onNext}
              disabled={isLoading}
              className="w-full flex items-center gap-2"
            >
              Next Question
              <span className="material-symbols-outlined">arrow_forward</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
