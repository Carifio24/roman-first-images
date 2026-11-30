import { Folder } from "@wwtelescope/engine";
import type { BaseTourStepContent } from "@cosmicds/vue-toolkit";
import type { ObjectOfInterest, View } from "./tour/tourActions";
import type { ComparisonKey } from "./disembargo";
import type { WtmlLoaderReturn } from "./composables/useWtmlLoader";

export interface FolderViewProps {
  rootFolder: Folder;
  flexDirection: "row" | "column";
  gap?: string;
  backgroundColor?: string;
  thumbnailColor?: string;
  highlightColor?: string;
  textColor?: string;
  startExpanded?: boolean;
}

export type ItemSelectionType = "click" | "dblclick" | "keyup" | "folder";

export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

export interface TourSetup extends BaseTourStepContent {
  /** comparison keys (see comparisons.ts) */
  comparisons?: ComparisonKey[];
  final?: boolean;
  /** show the splash gesture (the "drag/zoom" hint) while this step is up */
  showGesture?: boolean;
}

/** everything one tour needs */
export interface TourPart {
  wtmlFile: string;
  create: (wtml: WtmlLoaderReturn) => TourSetup[];
  objectsOfInterest: ObjectOfInterest[];
}

/** one tour step's text */
export interface TourStepText {
  "text": string[];
}

/** a tour's title and the text of each of its steps */
export interface TourText {
  "title": string;
  "initialPosition": View;
  "intro": TourStepText;
  "zoom-out": TourStepText;
  "zoom-in": TourStepText;
  "explore": TourStepText;
  "where-next": TourStepText;
}
