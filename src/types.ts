import { Folder, type Place } from "@wwtelescope/engine";
import type { BaseTourStepContent, BaseTourStepOptions } from "./composables/useTour";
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

export interface TourStepOptions extends BaseTourStepOptions {
  instant: boolean;
}

export interface TourSetup extends BaseTourStepContent <TourStepOptions> {
  /** comparison keys (see comparisons.ts) this step offers; the explore step shows them as buttons */
  comparisons?: ComparisonKey[];
  /** show the objects of interest on the sky */
  objects?: boolean;
  final?: boolean;
  /** show the splash gesture (the "drag/zoom" hint) while this step is up */
  showGesture?: boolean;
  /** show labels for Objects of interest on this step */
  showLabels?: boolean;
  /** show opacity slider on this step. */
  showSlider?: boolean;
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

/**
 * A tour's title, plus whatever named positions (View) and step text (TourStepText) that tour uses.
 * Only the title is required, so each tour has its own set of keys.
 * Declare a tour's text with `= { ... } satisfies TourText`, not `: TourText = { ... }`:
 * that keeps the tour's own keys, so a key the tour doesn't define is a type error where it's used.
 */
export interface TourText {
  "title": string;
  [key: string]: string | View | TourStepText;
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
