import React, { useEffect, useState } from 'react';
import { AnswerCard, type AnswerState } from '../components/AnswerCard.tsx';
import { ProgressIndicator } from '../components/ProgressIndicator.tsx';
import { StatsChip } from '../components/StatsChip.tsx';
import { Button } from '../components/Button.tsx';
import { nextCity } from "../../core/quiz.ts";
import type { QuestionData } from "../../core/types.ts";
import { useQuizTimer } from '../../hooks/useQuizTimer.ts';
import { useQuizStats } from '../../hooks/useQuizStats.ts';


export const QuizPage: React.FC = () => {
  const [question, setQuestion] = useState<QuestionData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const { formattedTime, startTimer, stopTimer } = useQuizTimer();
  const { stats, recordAnswer } = useQuizStats();

  useEffect(() => {
    if (!isLoading && question && !isAnswered) {
      startTimer();
    } else {
      stopTimer();
    }
  }, [isLoading, question, isAnswered, startTimer, stopTimer]);

  // const mockCity = "Paris";
  // const mockOptions = ["London", "Paris", "Berlin", "Madrid"];

  const loadNextQuestion = async () => {
    setIsLoading(true);
    try {
      const data = await nextCity();
      setQuestion(data);
    } catch (error) {
      console.error("Failed to fetch the next city data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (option: string) => {
    if (isAnswered || isLoading) return;
    setSelectedAnswer(option);
  };

  const handleSubmit = () => {
    if (!selectedAnswer || !question) return;
    setIsAnswered(true);

    const isCorrect = selectedAnswer === question.cityName;
    recordAnswer(isCorrect);
  };

  const handleNext = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    void loadNextQuestion();
  };

  useEffect(() => {
    void loadNextQuestion();
  }, []);

  const currentOptions = question?.options || [];

  return (
    <div className="min-h-screen bg-background p-4 md:p-lg max-w-[1200px] mx-auto">
      {/* Header section with Stats */}
      <header className="flex justify-between items-center mb-md">
        <h1 className="text-headline-md text-on-surface font-bold">City Guess Quiz</h1>
        <div className="flex gap-sm">
          {/* TODO: make score system with streak bonus, speed bonus etc. */}
          <StatsChip label="Score" value={`${stats.correctAnswers}`} />
          <StatsChip label="Streak" value={`${stats.streak} 🔥`} />
          <StatsChip label="Time" value={formattedTime} />
        </div>
      </header>

      {/* Progress */}
      <div className="mb-lg">
        <ProgressIndicator current={stats.correctAnswers} total={stats.totalAnswered} />
      </div>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {/* Left Column: Image Area */}
        <div className="w-full bg-surface-container-highest rounded-xl border border-outline-variant shadow-card flex flex-col items-center justify-center overflow-hidden min-h-[300px] md:min-h-[500px]">
          {/* Image block */}
          {isLoading ? (
            // Loading spinner
            <div className="flex flex-col items-center animate-pulse">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-body-lg font-medium text-on-surface-variant">Loading next location...</p>
            </div>
          ) : question?.cityUrl ? (
            // Image render
            <img
              src={question.cityUrl}
              alt="Famous landmark"
              className="w-full h-full object-cover transition-opacity duration-300"
              loading="lazy"
            />
          ) : (
            // Fallback
            <div className="text-center p-md text-error">
              <p className="text-body-lg font-medium">Image unavailable</p>
            </div>
          )}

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
            {currentOptions.map((option) => {
              let state: AnswerState = 'default';

              if (isAnswered && question) {
                if (option === question.cityName) state = 'correct';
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
                  disabled={isAnswered || isLoading}
                />
              );
            })}
          </div>

          <div className="mt-auto pt-lg border-t border-outline-variant flex justify-end">
            {!isAnswered ? (
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer || isLoading}
                className="w-full sm:w-auto"
              >
                Submit Answer
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={isLoading}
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
