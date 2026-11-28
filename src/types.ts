import { Folder, type Place } from "@wwtelescope/engine";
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
  /** comparison keys (see comparisons.ts) this step offers; the explore step shows them as buttons */
  comparisons?: ComparisonKey[];
  /** show the objects of interest on the sky */
  objects?: boolean;
  final?: boolean;
}

/** everything one tour needs */
export interface TourPart {
  wtmlFile: string;
  create: (wtml: WtmlLoaderReturn) => TourSetup[];
  objectsOfInterest: ObjectOfInterest[];
  /** the Tell Me More write-up for this tour's image */
  info?: ImageInfo;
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

/** what Tell Me More shows for one tour's image, beside the description from its wtml */
export interface ImageInfo {
  /** comparison keys (see comparisons.ts) offered in Tell Me More */
  comparisons?: ComparisonKey[];
}

/** one comparison as Tell Me More shows it */
export interface ComparisonOption {
  key: ComparisonKey;
  name: string;
  shortName: string;
  /** its place in the comparisons wtml, for the thumbnail */
  place?: Place;
  description: string;
}
