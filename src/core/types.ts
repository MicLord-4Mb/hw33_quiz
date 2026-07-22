import {CITIES} from "./constants.ts";

export type ArrayIndex = number & { readonly __brand: unique symbol };
export type City = typeof CITIES[number];
export type RandomIndexGenerator = (max: number) => ArrayIndex;