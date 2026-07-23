import { CITIES } from "./constants.ts";

export type ArrayIndex = number & { readonly __brand: unique symbol };
export type City = typeof CITIES[number];
export type RandomIndexGenerator = (max: number) => ArrayIndex;

export interface ApiUnsplashUrls {
  raw: string;
  full: string;
  regular: string;
  small: string;
  thumb: string;
}

export interface ApiUnsplashResponse {
  urls: ApiUnsplashUrls;
}

export interface QuestionData {
  cityName: City;
  cityUrl: string;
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