import React, {useEffect, useState} from 'react';
import { AnswerCard, type AnswerState } from '../components/AnswerCard.tsx';
import { ProgressIndicator } from '../components/ProgressIndicator.tsx';
import { StatsChip } from '../components/StatsChip.tsx';
import { Button } from '../components/Button.tsx';
import {nextCity} from "../../core/quiz.ts";


export const QuizPage: React.FC = () => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const mockCity = "Paris";
  const mockOptions = ["London", "Paris", "Berlin", "Madrid"];

  const loadNextQuestion = async () => {
    const {cityName, cityUrl, options} = await nextCity();
  }

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setIsAnswered(true);
  };

  const handleNext = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    // Move to next question logic would go here
  };

  useEffect(() => {
    loadNextQuestion();
  }, []);

  return (
    <div className="min-h-screen bg-background p-4 md:p-lg max-w-[1200px] mx-auto">
      {/* Header section with Stats */}
      <header className="flex justify-between items-center mb-md">
        <h1 className="text-headline-md text-on-surface font-bold">City Guess Quiz</h1>
        <div className="flex gap-sm">
          <StatsChip label="Score" value="1200" />
          <StatsChip label="Streak" value="3 🔥" />
          <StatsChip label="Time" value="00:15" />
        </div>
      </header>

      {/* Progress */}
      <div className="mb-lg">
        <ProgressIndicator current={4} total={10} />
      </div>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {/* Left Column: Image Area */}
        <div className="w-full bg-surface-container-highest rounded-xl border border-outline-variant shadow-card flex flex-col items-center justify-center overflow-hidden min-h-[300px] md:min-h-[500px]">
          {/* Mock image placeholder */}
          <div className="text-center p-md text-on-surface-variant">
            <svg className="w-16 h-16 mx-auto mb-4 text-primary opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 22V12h6v10" />
            </svg>
            <p className="text-body-lg font-medium">Famous Landmark Image Here</p>
          </div>
        </div>

        {/* Right Column: Question & Answers */}
        <div className="flex flex-col">
          <h2 className="text-headline-lg md:text-headline-xl font-extrabold text-on-surface mb-sm">
            Which city is this?
          </h2>
          <p className="text-body-md text-on-surface-variant mb-lg">
            Identify the city based on the landmark shown in the picture.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md mb-lg">
            {mockOptions.map((option) => {
              let state: AnswerState = 'default';
              
              if (isAnswered) {
                if (option === mockCity) state = 'correct';
                else if (option === selectedAnswer) state = 'incorrect';
                else state = 'default';
              } else if (selectedAnswer === option) {
                state = 'hover'; // Use hover state as a "selected" indicator before submit
              }

              return (
                <AnswerCard 
                  key={option} 
                  text={option} 
                  state={state}
                  onClick={() => handleSelect(option)}
                  disabled={isAnswered}
                />
              );
            })}
          </div>

          <div className="mt-auto pt-lg border-t border-outline-variant flex justify-end">
            {!isAnswered ? (
              <Button 
                onClick={handleSubmit} 
                disabled={!selectedAnswer}
                className="w-full sm:w-auto"
              >
                Submit Answer
              </Button>
            ) : (
              <Button 
                onClick={handleNext}
                className="w-full sm:w-auto"
              >
                Next Question
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
