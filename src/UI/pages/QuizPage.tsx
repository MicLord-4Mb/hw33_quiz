import { useEffect, useState, useCallback, useRef } from 'react';
/* Types */
import type { City, QuestionData } from "../../core/types.ts";
/* Core */
import { nextCity } from "../../core/quiz.ts";
/* UI Components */
import { Header } from '../components/layout/Header.tsx';
import { Footer } from '../components/layout/Footer.tsx';
import { ProgressIndicator } from '../components/quiz/ProgressIndicator.tsx';
import { StatsChip } from '../components/quiz/StatsChip.tsx';
import { QuestionImage } from "../components/quiz/QuestionImage.tsx";
import { QuestionPanel } from "../components/quiz/QuestionPanel.tsx";
import { AuthModal } from '../components/modals/AuthModal.tsx';
import { WelcomeModal } from '../components/modals/WelcomeModal.tsx';
import { SettingsModal } from '../components/modals/SettingsModal.tsx';
import { TimerChip } from '../components/quiz/TimerChip.tsx';
/* Hooks*/
import { useUser } from '../../context/useUser.ts';
import { useQuizStats } from '../../hooks/useQuizStats.ts';

export const QuizPage = () => {
  const [question, setQuestion] = useState<QuestionData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const fetchIdRef = useRef(0);

  const [selectedAnswer, setSelectedAnswer] = useState<City | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const { stats, recordAnswer } = useQuizStats();
  const { currentUser } = useUser();

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isNewUserLogin, setIsNewUserLogin] = useState(false);

  const isTimerRunning = !isLoading && !!question && !isAnswered && !!currentUser && !isAuthModalOpen && !isSettingsModalOpen && !isWelcomeModalOpen;
  const currentOptions = question?.options || [];
  const score = stats.correctAnswers * 10;
  const accuracy = stats.totalAnswered > 0
    ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100)
    : 0;

  useEffect(() => {
    void loadNextQuestion();
  }, []);

  useEffect(() => {
    if (!currentUser && !isAuthModalOpen) {
      setIsAuthModalOpen(true);
    }
  }, [currentUser, isAuthModalOpen]);

  const loadNextQuestion = async () => {
    setIsLoading(true);
    const fetchId = ++fetchIdRef.current;

    try {
      const data = await nextCity();
      if (fetchId === fetchIdRef.current) {
        setQuestion(data);
      }
    } catch (error) {
      if (fetchId === fetchIdRef.current) {
        console.error("Failed to fetch the next city data:", error);
      }
    } finally {
      if (fetchId === fetchIdRef.current) {
        setIsLoading(false);
      }
    }
  };

  const handleSelect = useCallback((option: City) => {
    if (isAnswered || isLoading) return;
    setSelectedAnswer(option);
  }, [isAnswered, isLoading]);

  const handleSubmit = useCallback(() => {
    if (!selectedAnswer || !question) return;

    setIsAnswered(true);

    const isCorrect = selectedAnswer === question.cityName;

    recordAnswer(isCorrect);
  }, [selectedAnswer, question, recordAnswer]);

  const handleNext = useCallback(() => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    void loadNextQuestion();
  }, []);

  const handleAuthSuccess = (isNewUser: boolean) => {
    setIsAuthModalOpen(false);
    setIsNewUserLogin(isNewUser);
    setIsWelcomeModalOpen(true);
  };

  const handleWelcomeClose = useCallback(() => {
    setIsWelcomeModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col text-on-background">
      <Header
        score={score}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />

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
          <TimerChip isRunning={isTimerRunning} userId={currentUser?.id} />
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

      {/* Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        canCancel={!!currentUser}
      />

      <WelcomeModal
        isOpen={isWelcomeModalOpen}
        userName={currentUser?.userName || ''}
        isNewUser={isNewUserLogin}
        onClose={handleWelcomeClose}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />
    </div>
  );
};
