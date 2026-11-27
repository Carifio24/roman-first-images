import { createTourRubinA } from "../tour/tourRubinA";
import { createTourRubinB } from "../tour/tourRubinB";
import type { TourPart } from "../types";
import { tourRubinAText, tourRubinBText } from "./tourText-rubin";
import { objectsOfInterestRubinA, objectsOfInterestRubinB } from "./objectsOfInterest-rubin";
import { imageInfoRubinA, imageInfoRubinB } from "./imageInfo-rubin";

/** the public example tours, built on the two Rubin First Look images; same exports as tourIndex.ts */
export type TourName = 'tourRubinA' | 'tourRubinB';

export const tourOrder = new Map<TourName, number>([
  ['tourRubinA', 0],
  ['tourRubinB', 1],
]);

export const tourTitles = new Map<TourName, string>([
  ["tourRubinA", tourRubinAText["title"]],
  ["tourRubinB", tourRubinBText["title"]],
]);

// everything each tour needs, by name
export const tourParts: Record<TourName, TourPart> = {
  tourRubinA: { wtmlFile: "./imageA-rubin.wtml", create: createTourRubinA, objectsOfInterest: objectsOfInterestRubinA, info: imageInfoRubinA },
  tourRubinB: { wtmlFile: "./imageB-rubin.wtml", create: createTourRubinB, objectsOfInterest: objectsOfInterestRubinB, info: imageInfoRubinB },
};

// tour names in display order, from tourOrder
export const orderedTourNames: TourName[] = [];
tourOrder.forEach((index, name) => {
  orderedTourNames[index] = name;
});


import imageA from "../assets/images/imageA.jpg";
import imageB from "../assets/images/imageB.jpg";

const thumbnails: Record<TourName, string> = {
  tourRubinA: imageA,
  tourRubinB: imageB,
};
export const tourThumbnails = orderedTourNames.map((name) => thumbnails[name]);
