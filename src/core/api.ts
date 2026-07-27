import type { ApiUnsplashResponse, City, CityImageData } from "./types.ts";
import { API_CONFIG } from "./constants.ts";

export const getCityImg = async (cityName: City, width = 640, height = 480): Promise<CityImageData> => {

  const query = `${cityName} city architecture`;
  const params = new URLSearchParams({
    query: query,
    orientation: "landscape",
    content_filter: "high",
    client_id: API_CONFIG.API_KEY,
  });
  const endpoint = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RANDOM}?${params.toString()}`;

  try {
    if (!API_CONFIG.API_KEY) {
      throw new Error("API key Unsplash not found in .env");
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Error Unsplash API: ${response.status}`);
    }

    // TODO: validate response
    const data = (await response.json()) as ApiUnsplashResponse;

    //const rawUrl = data.urls.small;
    //return `${rawUrl}&w=${width}&h=${height}&fit=crop&q=80`;
    return {
      authorName: data.user.name,
      urls: data.urls,
      country: data.location?.country ?? 'Unknown',
      description: data.description ?? 'No description',
      photoUrl: data.links.html
    }

  } catch (error) {
    console.error("Can't get an image:", error);
    // return a stub in case of a random network drop or request limitation
    // AI generated
    const svgError = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="#1e1e1e"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f44336" font-family="sans-serif" font-size="20">
        Image Load Error
      </text>
    </svg>`;

    const fallbackUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgError)}`;

    return {
      authorName: "Unknown Author",
      urls: {
        raw: fallbackUrl,
        full: fallbackUrl,
        regular: fallbackUrl,
        small: fallbackUrl,
        thumb: fallbackUrl,
      },
      country: "Unknown",
      description: "Image Load Error",
      photoUrl: fallbackUrl,
    };
  }
};