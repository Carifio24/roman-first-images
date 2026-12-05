import type { ImageInfo } from "../types";

// Tell Me More for the real tours; each image's description comes from its wtml.
// list the comparisons to offer for each image (keys from comparisons-embargo.ts); trim to the ones worth showing
export const imageInfoF: ImageInfo = {
  comparisons: [
    "tourF-wide-hst",
    "tourF-wide-spitzer",
    "tourF-wide-ground",
    "tourF-wide-radio",
    "tourF-wide-xray",
    "tourF-zoom-hst",
    "tourF-zoom-webb",
    "tourF-zoom-ground",
    "tourF-zoom-radio",
    "tourF-zoom-xray",
  ],
};

export const imageInfoB: ImageInfo = {
  comparisons: ["tourB-1-hst", "tourB-1-jwst"],
};

export const imageInfoC: ImageInfo = {
  comparisons: ["tourC-ground", "tourC-1", "tourC-2", "tourC-3-hubble", "tourC-4-hubble", "tourC-5-chandra"],
};

export const imageInfoD: ImageInfo = {
  comparisons: ["tourD-1-hst"],
};

export const imageInfoE: ImageInfo = {
  comparisons: ["tourE-hubble", "tourE-radio", "tourE-ground"],
};

export const imageInfoA: ImageInfo = {
  comparisons: [],
};
