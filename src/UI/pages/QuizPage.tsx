import React, { useEffect, useState } from 'react';
import { AnswerCard, type AnswerState } from '../components/AnswerCard.tsx';
import { ProgressIndicator } from '../components/ProgressIndicator.tsx';
import { StatsChip } from '../components/StatsChip.tsx';
import { Button } from '../components/Button.tsx';
import { Header } from '../components/Header.tsx';
import { Footer } from '../components/Footer.tsx';
import { ResultBanner } from '../components/ResultBanner.tsx';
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
  
  // Calculate mock values for UI
  const score = stats.correctAnswers * 10;
  const accuracy = stats.totalAnswered > 0 
    ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-background flex flex-col text-on-background">
      <Header score={score} />

      <main className="flex-grow pt-24 pb-12 px-margin-mobile md:px-lg max-w-max-width mx-desktop w-full">
        {/* Progress */}
        <div className="mb-lg">
          <ProgressIndicator current={stats.correctAnswers} total={stats.totalAnswered} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          {/* Left Column: Image Area */}
          <div className="lg:col-span-7">
            <div className="relative group aspect-video lg:aspect-auto lg:h-[500px] bg-surface-container-highest rounded-xl border border-outline-variant shadow-card flex flex-col items-center justify-center overflow-hidden min-h-[300px]">
              {isLoading ? (
                <div className="flex flex-col items-center animate-pulse">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-body-lg font-medium text-on-surface-variant">Loading next location...</p>
                </div>
              ) : question?.cityUrl ? (
                <>
                  <img
                    src={question.cityUrl}
                    alt="City View"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                  <button className="absolute bottom-md right-md bg-white/20 backdrop-blur-md text-white px-md py-xs rounded-full border border-white/30 flex items-center gap-xs text-label-md hover:bg-white/40 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                    Zoom in
                  </button>
                </>
              ) : (
                <div className="text-center p-md text-error">
                  <p className="text-body-lg font-medium">Image unavailable</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Question & Answers */}
          <div className="lg:col-span-5 flex flex-col gap-md">
            <div className="bg-surface-container-lowest p-md md:p-lg rounded-xl shadow-card border border-outline-variant flex flex-col h-full">
              <h2 className="text-headline-md font-bold text-on-surface mb-lg">
                Which city is shown in the picture?
              </h2>

              <div className="grid grid-cols-1 gap-sm mb-lg">
                {currentOptions.map((option) => {
                  let state: AnswerState = 'default';

                  if (isAnswered && question) {
                    if (option === question.cityName) state = 'correct';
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
                      onClick={() => handleSelect(option)}
                      disabled={isAnswered || isLoading}
                    />
                  );
                })}
              </div>

              <div className="mt-auto pt-lg border-t border-outline-variant flex flex-col gap-md">
                {isAnswered && question && (
                  <ResultBanner 
                    isCorrect={selectedAnswer === question.cityName} 
                    score={score}
                  />
                )}
                
                {!isAnswered ? (
                  <Button
                    onClick={handleSubmit}
                    disabled={!selectedAnswer || isLoading}
                    className="w-full"
                  >
                    Submit Answer
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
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
        </div>

        {/* Stats Chips Grid */}
        <div className="mt-xl grid grid-cols-2 md:grid-cols-4 gap-md">
          <StatsChip 
            icon="timer" 
            label="Time" 
            value={formattedTime} 
            iconColorClass="text-primary" 
          />
          <StatsChip 
            icon="local_fire_department" 
            label="Streak" 
            value={`${stats.streak} wins`} 
            iconColorClass="text-tertiary" 
          />
          <StatsChip 
            icon="public" 
            label="Region" 
            value="Global" 
            iconColorClass="text-secondary" 
          />
          <StatsChip 
            icon="trending_up" 
            label="Accuracy" 
            value={`${accuracy}%`} 
            iconColorClass="text-primary-container" 
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

