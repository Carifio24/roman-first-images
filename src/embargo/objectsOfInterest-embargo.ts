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
    view: { raDeg: 159.22444772054698, decDeg: -58.6285210535348, zoomDeg: 1, rollDeg: 0 },
    description: `
    The iconic "Cosmic Cliffs" were carved into of the surrounding bubble of gas and dust by the hot young stars of the NGC 3324 open cluster. The "fingers" reaching in are patches where dust has slowed the erorsion of the bubble wall.
    
    Compare Roman's view with Hubble and JWST! Roman captures a much larger image than either.
    `,
    comparisons: ["tourB-1-jwst", "tourB-1-hst"],
  },
  {
    name: "Little Jewel Box",
    "view": { "raDeg": 158.94078960361753, "decDeg": -58.23098136614187, "zoomDeg": 0.8177352969894207, "rollDeg": 0 },
    description: "The Little Jewel Box is a young (~12 million years old) open cluster of about 100 stars that were born together. The bright orange star is a red supergiant that would have been born as one of the biggest and brightest stars in the cluster, but big stars evolve quickly from hot blue dwarfs to cool red supergiants. ",
  },
  {
    name: "Planetary Nebula",
    "view": { "raDeg": 159.335629, "decDeg": -58.995068, "zoomDeg": 0.23, "rollDeg": 0 },
    description: "Roman's equisitve sensitivity even allows us to see object behind the Carina complex, like this planetary nebula, which is what is leftover when stars like the Sun die."
  },
  {
    name: "Star Formation",
    "view": { "raDeg": 159.41926860523222, "decDeg": -58.44424152135133, "zoomDeg": 0.3291779807244576, "rollDeg": 103.24699468257447 },
    description: `
    Inside this dark cloud you can see where stars are forming, with bright glowing jets of gas appearing to breakout of the dark filament.
    
    Roman can see many such regions in the image, revealing turbulent environment of these young stars. 
    `,
  },
  {
    name: "Ionized bubble",
    "view": { "raDeg": 159.64718161284577, "decDeg": -58.04499979785385, "zoomDeg": 0.9, "rollDeg": 103.24699468257447 },
    radius: 0.9 / 12 / 2,
    description: `
    Here we see a small version of what is called an H II (pronounced "H-two") region, a region of ionized hydrogen gas, like the bright blue region in the center of the main image. 
    This one is likely being lit up by the single bright blue star in its center.
     
    Roman reveals many of these bubble-like structures. How many you can find? 
    `,
  },
  {
    id: "tourB-object1",
    name: "Gabriela Mistral Nebula",
    "view": {raDeg: 159.50186253469064, decDeg: -58.60825507775896, zoomDeg: 3, rollDeg: 0},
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
    name: "Trapezium Cluster",
    "view": { "raDeg": 83.81848798450437, "decDeg": -5.388289675714808, "zoomDeg": 0.16244463802519296, "rollDeg": 0 },
    radius: 0.01,
    description: `The four stars in this trapezoid formation at the heart of the Orion Nebula are the brightest members of a young star cluster.
    
    Fade between Hubble's and Roman's views. Notice how much deeper you can see with Roman's infrared vision.`,
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Dusty Disk",
    "view": { "raDeg": 83.79712015875964, "decDeg": -5.407338643128628, "zoomDeg": 0.024029057915782564, "rollDeg": 0 }, 
    radius: 0.0015, // had to expand circle and zoom out because misalignment btw images means the hubble one falls outside the circle
    description: `The dark patch in the Hubble image is a dusty disk around a young star. Roman can see through the dust to reveal the young star within.
    
    (A small misalignment between the Hubble and Roman images is noticeable at these zoomed in views.)`, 
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Kleinmann-Low Nebula",
    "view": { "raDeg": 83.80275378134183, "decDeg": -5.359636492348501, "zoomDeg": 0.4293115936717917, "rollDeg": 29.62191800826359 },
    description: `The red fingers emanating out in this close up view of the Orion Nebula were caused by an explosion set off some 500 years ago, possibly when a small cluster of young stars dispersed.
    Only one finger is visible in the Hubble image.`, 
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "So Many Galaxies",
    "view": { "raDeg": 83.9140966983939, "decDeg": -5.606656609198847, "zoomDeg": 0.06008920597092275, "rollDeg": 30.194875803394442 },
    description: `Pan around the thinner regions of the Orion Nebula, and you will notice an ocean of distant galaxies lurking in the background.
    The galaxies do not appear at all in the Hubble image.`,
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Spiral Galaxy",
    "view": { "raDeg": 84.474590545904, "decDeg": -5.395473021651245, "zoomDeg": 0.22308816764952794, "rollDeg": 30.194875803394442 },
    description: "A beautiful spiral galaxy is revealed through Orion's dust.",
  },
  
  {
    name: "Running Man Nebula",
    "view": { "raDeg": 83.88234862381103, "decDeg": -4.802654087437445, "zoomDeg": 2.285987409211436, "rollDeg": -62.910765905364315 },
    description: `The "Running Man Nebula" is a bright nebula that marks the top of Orion's sword. Observers think it has the shape of a person swinging their arms as they run.`,
  },
  {
    name: `Star-Forming Spine`,
    "view": { "raDeg": 83.87208882577085, "decDeg": -5.0710794728795285, "zoomDeg": 1.1751364041343924, "rollDeg": -18.048170546620817 },
    description: `Embedded in this dark dust lane, dozens of deeply embedded young stars are forming. Many are beginning to disrupt the cloud. 
    The dense cloud material is dark and red, but the young stars drive jets which excavate and light up bowl-shaped cavities, which appear a brighter yellow.`,
  },
  // Uncomment if we find out this is something of note.
  // {
  //   name: `Cool-looking Mystery Object`,
  //   "view": { "raDeg": 83.97919478729227, "decDeg": -5.655628116049759, "zoomDeg": 0.34380178228685765, "rollDeg": 30.194875803394442 },
  //   description: `Lorem ipsum`,
  // }
  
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
