import type { ObjectOfInterest } from "../tour/tourActions";

/** to create a new object of interest, simply find a view you like, run "getView() in the console, ad add it here" */
// galactic center
export const objectsOfInterestF: ObjectOfInterest[] = [
  {
    name: "Sagittarius A*",
    view: { raDeg: 266.4168371, decDeg: -29.0078106 , zoomDeg: 120, rollDeg: 0 },
    description: "Herein lies the Milky Way galaxies central black hole. Compare views from the X-ray to the radio. Compare Romans huge view with the smaller detailed views in other wavelength ranges",
    comparisons: [
      'tourF-zoom-xray',
      'tourF-zoom-hst',
      'tourF-zoom-ground',
      'tourF-zoom-webb',
      'tourF-zoom-radio',
    ]
  },
  
  {
    name: "Galactic Center",
    view: { raDeg: 266.5375, decDeg: -28.708, zoomDeg: 120, rollDeg: 0 },
    description: "The Galactic Center region is part of the galaxy of great interest to astronomers for many really interesting reasons someone else will write :)",
    comparisons: [
      'tourF-wide-xray',
      'tourF-wide-hst',
      'tourF-wide-ground',
      'tourF-wide-spitzer',
      'tourF-wide-radio',
    ]
  },
  {
    name: "The Brick",
    view: { raDeg: 266.5375, decDeg: -28.708, zoomDeg: 120, rollDeg: 0 },
    description: ".",
  },
];

// carina
export const objectsOfInterestB: ObjectOfInterest[] = [
  {
    name: "Cosmic Cliffs",
    view: { raDeg: 159.22444772054698, decDeg: -58.6285210535348, zoomDeg: 1, rollDeg: 101.18434662010341 },
    description: `
    The iconic "Cosmic Cliffs" were carved into of the surrounding bubble of gas and dust by the hot young stars of the NGC 3324 open cluster. The "fingers" reaching in are patches where dust has slowed the erosion of the bubble wall.
    
    Compare Roman's view with Hubble and Webb! Roman captures a much larger image than either.
    `,
    comparisons: ["tourB-1-jwst", "tourB-1-hst"],
  },
  {
    name: "Little Jewel Box",
    "view": { "raDeg": 158.94078960361753, "decDeg": -58.23098136614187, "zoomDeg": 0.8177352969894207, "rollDeg":  80.32868287734146 },
    description: "This is a young (~12 million years old) open cluster of about 100 stars that were born together. The bright orange star is a red supergiant that would have been born as one of the biggest, hottest stars in the cluster. They use up their energy the fastest, and this one has already evolved to a cool red supergiant. ",
  },
  {
    name: "Planetary Nebula",
    "view": { "raDeg": 159.335629, "decDeg": -58.995068, "zoomDeg": 0.09900745830000007, "rollDeg": 80.32868287734146 },
    description: "Roman's exquisite sensitivity allows us to see objects behind the Carina complex, like this planetary nebula, which is what remains when stars like the Sun die."
  },
  {
    name: "Star Formation",
    "view": { "raDeg": 159.41926860523222, "decDeg": -58.44424152135133, "zoomDeg": 0.3291779807244576, "rollDeg": 103.24699468257447 },
    description: `
    Inside this dark cloud you can see where stars are forming, with bright glowing jets of gas appearing to breakout of the dark filament.
    
    Roman can see many such regions in the image, revealing the turbulent environments of these young stars. 
    `,
  },
  {
    name: "Ionized Bubble",
    "view": { "raDeg": 159.64718161284577, "decDeg": -58.04499979785385, "zoomDeg": 0.9, "rollDeg": 80.32868287734146 },
    radius: 0.9 / 12 / 2,
    description: `
    This is a small H II (pronounced "H-two") region of ionized hydrogen. Ultraviolet light from neighboring blue stars separates the protons and electrons. When they recombine, they send out the light we see here.
     
    Roman reveals many of these bubble-like structures. How many you can find? 
    `,
  },
  {
    id: "tourB-object1",
    name: "Gabriela Mistral Nebula",
    "view": {raDeg: 159.50186253469064, decDeg: -58.60825507775896, zoomDeg: 3, rollDeg: 80.32868287734146},
    description: "The home of the famous Cosmic Cliffs image is the Gabriela Mistral Nebula, a region of star formation in the Carina Nebula. The nebula is named after the Chilean poet Gabriela Mistral, who won the Nobel Prize in Literature in 1945.",
  },
];

// lmc
export const objectsOfInterestC: ObjectOfInterest[] = [
  {
    name: "Globular Cluster",
    "view": { "raDeg": 79.17795697076491, "decDeg": -69.6579685655916, "zoomDeg": 0.07196003600228633, "rollDeg": -14.725015334862185 },
    comparisons: ["tourC-4-hubble"],
    description: "A globular cluster located in the LMC. Roman can see it in context",
  },
  {
    name: "Globular Cluster",
    "view": { "raDeg": 78.29664501122738, "decDeg": -69.31316554684348, "zoomDeg": 0.11496498482385334, "rollDeg": 23.376678041337613 },
    comparisons: ["tourC-3-hubble"],
    description: "A globular cluster located in the LMC. Roman can see it in context",
  },
  {
    name: "Supernova Remnant",
    "view": { "raDeg": 79.66163135413808, "decDeg": -69.27106115561129, "zoomDeg": 0.08733536371531969, "rollDeg": 0 },
    comparisons: ["tourC-1"],
    description: "A supernova remnant located in the LMC. Roman can see it in context",
  }
];

// orion
export const objectsOfInterestD: ObjectOfInterest[] = [
  {
    name: "Trapezium Cluser",
    "view": { "raDeg": 83.82682238508391, "decDeg": -5.399150600247935, "zoomDeg": 0.5259498297965696, "rollDeg": 0 },
    description: "Fade between Hubble's and Roman's view of the Trapezium. Notice how much deeper you can see with Roman",
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Dusty Disk",
    "view": { "raDeg": 83.79706375457533, "decDeg": -5.406522469649527, "zoomDeg": 0.05023879082684208, "rollDeg": 0 },
    description: "The dark patch in the Hubble image is a dusty disk around a young star. Roman can see through the dust to reveal the young star within", 
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Kleinmann-Low Nebula",
    "view": { "raDeg": 83.81004536604996, "decDeg": -5.371639261282148, "zoomDeg": 0.21176611235196663, "rollDeg": 0 },
    description: "The red fingers emanating out in this close up view of the Orion Nebular were caused by an explosion set off some 500 years ago, possibly when a small cluster of young stars dispered.", 
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Galaxies",
    "view": { "raDeg": 83.91508137835365, "decDeg": -5.565946898902684, "zoomDeg": 0.20125217013997068, "rollDeg": 0 },
    description: "Roman reveals an ocean of background galaxies hidden behind the Orion Neblula.",
    comparisons: ["tourD-1-hst"],
  },
  
  {
    name: "Spiral Galaxy",
    "view": { "raDeg": 83.91508137835365, "decDeg": -5.565946898902684, "zoomDeg": 0.20125217013997068, "rollDeg": 0 },
    description: "A grand spiral galaxy is revealed through Orion's dust.",
  },
  {
    name: "Spiral Galaxy",
    "view": { "raDeg": 84.474590545904, "decDeg": -5.395473021651245, "zoomDeg": 0.22308816764952794, "rollDeg": 0 },
    description: "A spiral galaxy is revealed through Orion's dust.",
  },
  
];

// fornax a
export const objectsOfInterestE: ObjectOfInterest[] = [
  {
    name: "Fornax A Radio Galaxy",
    view: { raDeg: 50.62522414365003, decDeg: -37.21514824668936, zoomDeg: 6.043814450790682, rollDeg: 0 },
    description: "Lorem ipsum",
    comparisons: ["tourE-radio"],
  },
];


// abell 3128 cluster
export const objectsOfInterestA: ObjectOfInterest[] = [
  {
    name: "Jellyfish Galaxy",
    "view": { "raDeg": 52.58012010508605, "decDeg": -52.52032759569924, "zoomDeg": 0.20760297245460374, "rollDeg": -79.46924618464502 },
    description: `The interaction of these two galaxies is causing the gas and stars to be
      stripped away, making the galaxy look like a jellyfish.`
  },
  {
    name: "Galaxy with shells",
    "view": { "raDeg": 53.04506818032564, "decDeg": -52.53019035730644, "zoomDeg": 0.28426643797962464, "rollDeg": -69.04141431326423 },
    description: "Galaxies produce shells when interacting with small galaxies",
  },
  {
    name: "Pretty Pair of Galaxies",
    "view": { "raDeg": 52.890268146300286, "decDeg": -52.73288089759575, "zoomDeg": 0.2279881029857282, "rollDeg": -69.04141431326423 },
    description: "Roman will enable use to get Hubble quality images 1000 of times more galaxies than Hubble alone could",
  },
  {
    name: "REMOVE",
    view: { raDeg: 52.7239815002, decDeg: -52.46999468603505, zoomDeg: 6.043814450790682, rollDeg: 0 },
    description: "Lorem ipsum",
    comparisons: ["tourA-euclid"],
  },
];
