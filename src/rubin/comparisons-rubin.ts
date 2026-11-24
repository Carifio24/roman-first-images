/** the public comparisons, for the Rubin example tours; same exports as comparisons-embargo.ts */
export const comparisonsWtmlFile = "./comparisons-rubin.wtml";

/** comparison key (tour<Name>-<N>-<tag>) -> the full name of its imageset in the wtml, and its names (shortName labels the slider) */
export const comparisons = {
  "tourRubinA-1-hst": { "iset": "Messier 49 [hubble]", "name": "Hubble Space Telescope", "shortName": "Hubble" },
  "tourRubinA-2-jwst": { "iset": "NGC 4535 [jwst]", "name": "James Webb Space Telescope", "shortName": "Webb" },
  "tourRubinA-3-noao": { "iset": "A Galactic Illusion [noao]", "name": "Dark Energy Camera (DECam)", "shortName": "DECam" },
} as const;

export type ComparisonKey = keyof typeof comparisons;
