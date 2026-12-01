import { objectsOfInterestRubinA, objectsOfInterestRubinB } from "./objectsOfInterest-rubin";
import type { TourText } from "../types";

export const tourRubinAText = {
  "title": "Rubin A",
  "initialPosition": objectsOfInterestRubinA[0].view,
  "intro": { "text": ["This is a placeholder image from Rubin."] },
  "zoom-out": { "text": ["Roman can see so much of the sky in just a few pointings."] },
  "zoom-in": { "text": ["Use the slider to compare Hubble's view with Roman's."] },
  "explore": { "text": ["Click on an object to learn more and see other image comparisons."] },
  "where-next": { "text": ["Where to next?"] },
} satisfies TourText;

export const tourRubinBText = {
  "title": "Rubin B",
  "initialPosition": objectsOfInterestRubinB[0].view,
  "intro": { "text": ["This is a Rubin placeholder image."] },
  "zoom-out": { "text": ["Roman can see so much of the sky in just a few pointings."] },
  "zoom-in": { "text": ["Look at the clarity and detail in this image"] },
  "explore": { "text": ["Click on an object to learn more."] },
  "where-next": { "text": ["Where to next?"] },
} satisfies TourText;
