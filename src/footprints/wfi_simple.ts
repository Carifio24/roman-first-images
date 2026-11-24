import { Point } from "@/wwt/footprint";

/**
 * WFI_SIMPLE -- the 18 WFI detectors welded into one aperture, at one pointing.
RA 0 Dec 0 roll 240, PRD PRDOPSRSOC-005.
DISPLAY UNIT, not flown geometry: the weld is a 1' close and CLAIMS the inter-detector gaps.
1 ring, 31 vertices, 0.3156 deg^2
 * 1 part(s), 0 interior ring(s), 31 vertices.
 * RA IS CONTINUOUS and spans 0.000..359.871, which may fall outside [0, 360):
 * a part crossing the meridian is ONE ring reading through it, because cutting it
 * would draw a boundary down RA 0 that the survey does not have. Treat RA as an ANGLE.
 * `corners` is EXTERIORS ONLY and omits 0 interior ring(s), 0.0000 deg².
 * `solids` keeps them. holeIndices are VERTEX indices, not coordinate indices:
 *   earcut(s.vertices, s.holeIndices, 2)
 */
export const corners: Point[][] = [
  [
    [359.600818, 0.201183],
    [359.735456, 0.204172],
    [359.736594, 0.266982],
    [359.871227, 0.268923],
    [359.871464, 0.294391],
    [0.000326, 0.295034],
    [0.010741, 0.294983],
    [0.128859, 0.294409],
    [0.129090, 0.268944],
    [0.263734, 0.267021],
    [0.264860, 0.204217],
    [0.399515, 0.201247],
    [0.402410, 0.082778],
    [0.398976, 0.082842],
    [0.401503, -0.047522],
    [0.399231, -0.047489],
    [0.401271, -0.195526],
    [0.277321, -0.194317],
    [0.276701, -0.129644],
    [0.141419, -0.128687],
    [0.141266, -0.102158],
    [0.000234, -0.101809],
    [359.858997, -0.102181],
    [359.858843, -0.128711],
    [359.723576, -0.129688],
    [359.722956, -0.194364],
    [359.599030, -0.195594],
    [359.601067, -0.047554],
    [359.598800, -0.047587],
    [359.601336, 0.082780],
    [359.597905, 0.082715],
  ],
];

export const solids: { vertices: number[]; holeIndices: number[] }[] = [
  { vertices: [359.600818,0.201183,359.735456,0.204172,359.736594,0.266982,359.871227,0.268923,359.871464,0.294391,0.000326,0.295034,0.010741,0.294983,0.128859,0.294409,0.129090,0.268944,0.263734,0.267021,0.264860,0.204217,0.399515,0.201247,0.402410,0.082778,0.398976,0.082842,0.401503,-0.047522,0.399231,-0.047489,0.401271,-0.195526,0.277321,-0.194317,0.276701,-0.129644,0.141419,-0.128687,0.141266,-0.102158,0.000234,-0.101809,359.858997,-0.102181,359.858843,-0.128711,359.723576,-0.129688,359.722956,-0.194364,359.599030,-0.195594,359.601067,-0.047554,359.598800,-0.047587,359.601336,0.082780,359.597905,0.082715], holeIndices: [] },
];
