import React, { useEffect, useState } from 'react';
import { ProgressIndicator } from '../components/ProgressIndicator.tsx';
import { StatsChip } from '../components/StatsChip.tsx';
import { Header } from '../components/Header.tsx';
import { Footer } from '../components/Footer.tsx';
import { nextCity } from "../../core/quiz.ts";
import type { City, QuestionData } from "../../core/types.ts";
import { useQuizTimer } from '../../hooks/useQuizTimer.ts';
import { useQuizStats } from '../../hooks/useQuizStats.ts';
import { QuestionImage } from "../components/QuestionImage.tsx";
import { QuestionPanel } from "../components/QuestionPanel.tsx";

export const QuizPage: React.FC = () => {
  const [question, setQuestion] = useState<QuestionData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const { formattedTime, startTimer, stopTimer } = useQuizTimer();
  const { stats, recordAnswer } = useQuizStats();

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

  const handleSelect = (option: City) => {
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

  useEffect(() => {
    if (!isLoading && question && !isAnswered) {
      startTimer();
    } else {
      stopTimer();
    }
  }, [isLoading, question, isAnswered, startTimer, stopTimer]);

  const currentOptions = question?.options || [];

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
          <QuestionImage isLoading={isLoading} img={question?.cityImg} />
          {/* Right Column: Question & Answers */}
          <QuestionPanel
            options={currentOptions}
            correctCity={question?.cityName}
            selectedAnswer={selectedAnswer}
            isAnswered={isAnswered}
            isLoading={isLoading}
            score={score}
            onSelect={handleSelect}
            onSubmit={handleSubmit}
            onNext={handleNext}
          />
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

