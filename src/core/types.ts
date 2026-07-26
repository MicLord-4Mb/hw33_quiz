import { CITIES } from "./constants.ts";

export type ArrayIndex = number & { readonly __brand: unique symbol };
export type City = typeof CITIES[number];
export type RandomIndexGenerator = (max: number) => ArrayIndex;
export type AnswerState = 'default' | 'hover' | 'correct' | 'incorrect';

export type ApiUnsplashUrls = {
  raw: string;
  full: string;
  regular: string;
  small: string;
  thumb: string;
}

export interface ApiUnsplashResponse {
  description: string;
  urls: ApiUnsplashUrls;
  location: {
    country: string;
  }
  user: {
    name: string;
  }
  links: {
    html: string;
  }
}

export interface CityImageData {
  authorName: string;
  urls: ApiUnsplashUrls;
  country: string;
  description: string;
  photoUrl: string;
}

export interface QuestionData {
  cityName: City;
  cityImg: CityImageData;
  options: City[];
}

export interface UseQuizTimerReturn {
  seconds: number;
  formattedTime: string;
  isRunning: boolean;
  startTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
}

export interface QuizStats {
  totalAnswered: number;
  correctAnswers: number;
  streak: number;
}

export interface UseQuizStatsReturn {
  stats: QuizStats;
  recordAnswer: (isCorrect: boolean) => void;
  resetStats: () => void;
}

export interface User {
  id: string;
  userName: string;
  email: string;
  gameStats: QuizStats;
}

export interface UserContextState {
  currentUser: User | null;
  users: User[];
  login: (userName: string, email: string) => void;
  logout: () => void;
  deleteCurrentUser: () => void;
  updateUserStats: (stats: QuizStats) => void;
  resetUserStats: () => void;
  clearStats: () => void;
}
