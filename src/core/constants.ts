import type { QuizStats } from "./types";

// export const API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY;
export const API_CONFIG = {
  BASE_URL: 'https://api.unsplash.com',
  API_KEY: import.meta.env.VITE_UNSPLASH_API_KEY,
  ENDPOINTS: {
    RANDOM: '/photos/random',
    ID: '/photos/:id'
  }
}

export const QUIZ_STATS_STORAGE_KEY = 'quiz_stats_data_v1';
export const USERS_STORAGE_KEY = 'quiz_game_users_v1';
export const CURRENT_USER_ID_KEY = 'quiz_game_current_user_id_v1';

export const DEFAULT_QUIZ_STATS: Readonly<QuizStats> = Object.freeze({
  totalAnswered: 0,
  correctAnswers: 0,
  streak: 0,
});

export const CITIES = [
  "Paris",
  "London",
  "Rome",
  "Berlin",
  "Madrid",
  "Lisbon",
  "Amsterdam",
  "Prague",
  "Vienna",
  "Budapest",
  "Warsaw",
  "Athens",
  "Istanbul",
  "New York",
  "Los Angeles",
  "Chicago",
  "Toronto",
  "Vancouver",
  "Tokyo",
  "Kyoto",
  "Seoul",
  "Bangkok",
  "Singapore",
  "Dubai",
  "Cairo",
  "Marrakesh",
  "Cape Town",
  "Sydney",
  "Melbourne",
  "Rio de Janeiro",
] as const;
