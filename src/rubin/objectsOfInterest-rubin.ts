import type { ObjectOfInterest } from "../tour/tourActions";

export const objectsOfInterestRubinA: ObjectOfInterest[] = [
  { "name": "NGC 4365", "view": { "raDeg": 186.116667, "decDeg": 7.3175, "zoomDeg": 2.145401, "rollDeg": -48.96 }, "description": "A bunch of interesting information about this galaxy" },
  { "name": "NGC 4535", "view": { "raDeg": 188.58475, "decDeg": 8.197753, "zoomDeg": 2.3072, "rollDeg": -48.96 }, "description": "A bunch of interesting information about this galaxy", "comparisons": ["tourRubinA-2-jwst"] },
  { "name": "M 49", "view": { "raDeg": 187.4449, "decDeg": 8.0004, "zoomDeg": 3.926401, "rollDeg": -48.96 }, "description": "Hubble could only see the center of this galaxy", "comparisons": ["tourRubinA-1-hst"] },
  { "name": "NGC 4410 & NGC 4411", "view": { "raDeg": 186.723520, "decDeg": 8.911823, "zoomDeg": 4.120793, "rollDeg": -48.96 }, "description": "Ground based views let you see context but with limited resolution. Now we get the context and Hubble-like resolution.", "comparisons": ["tourRubinA-3-noao"] },
  { "name": "RSCG 55", "view": { "raDeg": 186.662333, "decDeg": 9.033972, "zoomDeg": 1.58, "rollDeg": -48.96 }, "description": "We get to see full galaxy clusters in context. So cool!" },
];

export const objectsOfInterestRubinB: ObjectOfInterest[] = [
  { "name": "NGC 6544", "view": { "raDeg": 271.83575, "decDeg": -24.997333, "zoomDeg": 4.08, "rollDeg": 12.0 }, "description": "What a cluster!" },
  { "name": "Trifid Nebula", "view": { "raDeg": 270.675, "decDeg": -22.971667, "zoomDeg": 9.520001, "rollDeg": 12.0 }, "description": "This region is forming young stars. Called the Trifid because it appears broken into 3 regions" },
  { "name": "Bochum 14", "view": { "raDeg": 270.498, "decDeg": -23.705, "zoomDeg": 14.28, "rollDeg": 12.0 }, "description": "Forget what this was. A star cluster?" },
  { "name": "M 21", "view": { "raDeg": 271.036, "decDeg": -22.505, "zoomDeg": 15.3, "rollDeg": 12.0 }, "description": "Probably a star cluster" },
  { "name": "Lagoon Nebula", "view": { "raDeg": 270.904167, "decDeg": -24.386667, "zoomDeg": 25.5, "rollDeg": 12.0 }, "description": "I think there is a monster here!" },
];
