// export const API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY;
export const API_CONFIG = {
  BASE_URL: 'https://api.unsplash.com',
  API_KEY: import.meta.env.VITE_UNSPLASH_API_KEY,
  ENDPOINTS: {
    RANDOM: '/photos/random',
    ID: '/photos/:id'
  }
}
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
