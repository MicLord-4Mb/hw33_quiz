import type {ApiUnsplashResponse, City} from "./types.ts";
import {API_CONFIG} from "./constants.ts";

export const getCityImgUrl = async (cityName: City, width = 640, height = 480): Promise<string> => {

  const query = encodeURIComponent(`${cityName} city architecture`);
  const endpoint = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RANDOM}?query=${query}&client_id=${API_CONFIG.API_KEY}`;

  try {
    if (!API_CONFIG.API_KEY) {
      throw new Error("API key Unsplash not found in .env");
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Error Unsplash API: ${response.status}`);
    }

    const data = (await response.json()) as ApiUnsplashResponse;

    const rawUrl = data.urls.raw;
    return `${rawUrl}&w=${width}&h=${height}&fit=crop&q=80`;

  } catch (error) {
    console.error("Can't get an image:", error);
    // return a stub in case of a random network drop or request limitation
    // IA generated
    const svgError = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="#1e1e1e"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f44336" font-family="sans-serif" font-size="20">
        Image Load Error
      </text>
    </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgError)}`;
  }
};