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
    "tourF-brick-webb",
    "tourF-arches-hst",
    "tourF-sgrb2-webb",
  ],
  widthDeg: 3.42,
};

export const imageInfoB: ImageInfo = {
  comparisons: ["tourB-1-hst", "tourB-1-jwst"],
  widthDeg: 1.40,
};

export const imageInfoC: ImageInfo = {
  comparisons: ["tourC-ground", "tourC-1", "tourC-2", "tourC-3-hubble", "tourC-4-hubble", "tourC-5-chandra"],
  widthDeg: 1.8,
};

export const imageInfoD: ImageInfo = {
  comparisons: ["tourD-1-hst"],
  widthDeg: 1.69 * 1.5,
};

export const imageInfoE: ImageInfo = {
  comparisons: ["tourE-hubble", "tourE-radio", "tourE-ground"],
  widthDeg: 0.92 * 1.25,
};

export const imageInfoA: ImageInfo = {
  comparisons: [],
  widthDeg: 0.95,
};
