import {API_KEY, CITIES} from "./constants.ts";
import type {ArrayIndex, City, RandomIndexGenerator} from "./types.ts";

const getRandomIdx: RandomIndexGenerator = (n) => {
  const idx = Math.floor(Math.random() * Math.abs(n));
  return idx as ArrayIndex;
}

const getRandomCity = (randIdxGenerator: RandomIndexGenerator ): City => {
  return CITIES[randIdxGenerator(CITIES.length)];
}

const getCityImgUrl = async (cityName: City, width = 640, height = 480): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API ключ Unsplash не найден в .env");
  }

  const query = encodeURIComponent(`${cityName} city architecture`);
  // 2. Обращаемся к официальному эндпоинту для случайного фото
  const endpoint = `https://api.unsplash.com/photos/random?query=${query}&client_id=${API_KEY}`;

  try {
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Ошибка Unsplash API: ${response.status}`);
    }

    const data = await response.json();

    // 3. Unsplash возвращает объект urls. Мы берем 'raw' (оригинал)
    // и динамически добавляем параметры ширины, высоты и обрезки (Imgix API)
    const rawUrl = data.urls.raw;
    return `${rawUrl}&w=${width}&h=${height}&fit=crop&q=80`;

  } catch (error) {
    console.error("Не удалось получить картинку:", error);
    // Возвращаем заглушку на случай падения сети или лимита запросов
    const svgError = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="#1e1e1e"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f44336" font-family="sans-serif" font-size="20">
        Image Load Error
      </text>
    </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgError)}`;
  }
};

// 4. Вызов тоже должен быть асинхронным
export const run = async () => {
  const nextCity = getRandomCity(getRandomIdx);
  const imgUrl = await getCityImgUrl(nextCity);

  console.log(`Город: ${nextCity}`);
  console.log(`Ссылка: ${imgUrl}`);
  return {cityName: nextCity, cityUrl: imgUrl};
};

