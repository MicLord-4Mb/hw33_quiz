import { CITIES } from "./constants.ts";
import type { ArrayIndex, City, QuestionData, RandomIndexGenerator } from "./types.ts";
import { getCityImg } from "./api.ts";

const getRandomIdx: RandomIndexGenerator = (n) => {
  return Math.floor(Math.random() * n) as ArrayIndex;
}

const getRandomCity = (randIdxGenerator: RandomIndexGenerator): City => {
  return CITIES[randIdxGenerator(CITIES.length)];
}

const getWrongOptions = (correctCity: City, count: number): City[] => {
  const otherCities = CITIES.filter(city => city !== correctCity);
  return shuffleArray(otherCities).slice(0, count);
};

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = getRandomIdx(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled
}

export const nextCity = async (): Promise<QuestionData> => {
  const randCity = getRandomCity(getRandomIdx);
  const cityImg = await getCityImg(randCity);
  const wrongOptions = getWrongOptions(randCity, 3)
  const options = shuffleArray([randCity, ...wrongOptions]);

  console.log(`City: ${randCity}`);
  console.log("PhotoData:", cityImg);
  console.log("Options:", options);
  return { cityName: randCity, cityImg: cityImg, options };
};

