import type { ObjectOfInterest } from "../tour/tourActions";

/** to create a new object of interest, simply find a view you like, run "getView() in the console, ad add it here" */
// galactic center
export const objectsOfInterestF: ObjectOfInterest[] = [
  {
    name: "Sagittarius A*",
    view: { raDeg: 266.4168371, decDeg: -29.0078106 , zoomDeg: 120 / 0.9, rollDeg: 0 },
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
    view: { raDeg: 266.5375, decDeg: -28.708, zoomDeg: 120 / 0.9, rollDeg: 0 },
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
    view: { raDeg: 266.5375, decDeg: -28.708, zoomDeg: 120 / 0.9, rollDeg: 0 },
    description: ".",
  },
];

// carina
export const objectsOfInterestB: ObjectOfInterest[] = [
  {
    name: "Cosmic Cliffs",
    view: { raDeg: 159.22444772054698, decDeg: -58.6285210535348, zoomDeg: 1 / 0.9, rollDeg: 101.18434662010341 },
    description: `
    The iconic "Cosmic Cliffs" were carved into of the surrounding bubble of gas and dust by the hot young stars of the NGC 3324 open cluster. The "fingers" reaching in are patches where dust has slowed the erosion of the bubble wall.
    
    Compare Roman's view with Hubble and Webb! Roman captures a much larger image than either.
    `,
    comparisons: ["tourB-1-jwst", "tourB-1-hst"],
  },
  {
    name: "Little Jewel Box",
    "view": { "raDeg": 158.94078960361753, "decDeg": -58.23098136614187, "zoomDeg": 0.8177352969894207 / 0.9, "rollDeg":  80.32868287734146 },
    description: "This is a young (~12 million years old) open cluster of about 100 stars that were born together. The bright orange star is a red supergiant that would have been born as one of the biggest, hottest stars in the cluster. They use up their energy the fastest, and this one has already evolved to a cool red supergiant. ",
  },
  {
    name: "Planetary Nebula",
    "view": { "raDeg": 159.335629, "decDeg": -58.995068, "zoomDeg": 0.09900745830000007 / 0.9, "rollDeg": 80.32868287734146 },
    description: "Roman's exquisite sensitivity allows us to see objects behind the Carina complex, like this planetary nebula, which is what remains when stars like the Sun die."
  },
  {
    name: "Star Formation",
    "view": { "raDeg": 159.41926860523222, "decDeg": -58.44424152135133, "zoomDeg": 0.3291779807244576 / 0.9, "rollDeg": 103.24699468257447 },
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
    "view": {raDeg: 159.50186253469064, decDeg: -58.60825507775896, zoomDeg: 3 / 0.9, rollDeg: 80.32868287734146},
    description: "The home of the famous Cosmic Cliffs image is the Gabriela Mistral Nebula, a region of star formation in the Carina Nebula. The nebula is named after the Chilean poet Gabriela Mistral, who won the Nobel Prize in Literature in 1945.",
  },
];

// lmc
export const objectsOfInterestC: ObjectOfInterest[] = [
  {
    name: "Globular Cluster (Hubble)",
    "view": { "raDeg": 79.17795697076491, "decDeg": -69.6579685655916, "zoomDeg": 0.07196003600228633 / 0.9, "rollDeg": -14.725015334862185 },
    comparisons: ["tourC-4-hubble"],
    description: "This is the globular cluster NGC 1898. Globular clusters are some of the oldest known objects in the universe. Compare with the Hubble image of this cluster. Bear in mind that LMC image was taken before it had stabilized its pointing and been fully focused.",
  },
  {
    name: "Globular Cluster",
    "view": { "raDeg": 79.65201245304604, "decDeg": -69.40702450933705, "zoomDeg": 0.3556879086744143 / 0.9, "rollDeg": 0 },
    description: "Globular clusters are some of the oldest known objects in the universe. How many others can you find?"
  },
  {
    name: "Spiral Shaped Nebular",
    "view": { "raDeg": 79.6626524917873, "decDeg": -69.24385251926991, "zoomDeg": 1.646526570527905, "rollDeg": 0 },
    comparisons: ["tourC-1"],
    description: "This spiral shaped nebula is called N119. How the nebular got its shape is not well understood.",
  },
  {
    name: "Background Galaxy",
    "view": { "raDeg": 80.11054667309406, "decDeg": -69.85678115193382, "zoomDeg": 0.1898952020184176, "rollDeg": -2.8647889756541174 },
    description: "Roman can peek through the LMC to background galaxies within it. How many others can you find?"
  },
  {
    name: "Emission Neblua",
    "view": { "raDeg": 80.39594424674397, "decDeg": -69.68037581764932, "zoomDeg": 0.1927767337367851, "rollDeg": 0 },
    description: "This Roman image of the LMC is scattered wtih purple regions. Many, like this one, are large bubbles of hygrogen gas heated by stars."
  },
  {
    name: "Planetary Nebular",
    "view": { "raDeg": 79.68865341451499, "decDeg": -69.16987596649986, "zoomDeg": 0.026458253393018463, "rollDeg": 0 },
    description: "Generally much smaller than the large bubbles that comprise emission nebula, are planetary nebula, which are the remains of stars like out Sun after they die. "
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
    "view": { "raDeg": 83.80275378134183, "decDeg": -5.359636492348501, "zoomDeg": 0.4293115936717917 / 0.9, "rollDeg": 29.62191800826359 },
    description: `The red fingers emanating out in this close up view of the Orion Nebula were caused by an explosion set off some 500 years ago, possibly when a small cluster of young stars dispersed.
    Only one finger is visible in the Hubble image.`, 
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "So Many Galaxies",
    "view": { "raDeg": 83.9140966983939, "decDeg": -5.606656609198847, "zoomDeg": 0.06008920597092275 / 0.9, "rollDeg": 30.194875803394442 },
    description: `Pan around the thinner regions of the Orion Nebula, and you will notice an ocean of distant galaxies lurking in the background.
    The galaxies do not appear at all in the Hubble image.`,
    comparisons: ["tourD-1-hst"],
  },
  {
    name: "Spiral Galaxy",
    "view": { "raDeg": 84.474590545904, "decDeg": -5.395473021651245, "zoomDeg": 0.22308816764952794 / 0.9, "rollDeg": 30.194875803394442 },
    description: "A beautiful spiral galaxy is revealed through Orion's dust.",
  },
  
  {
    name: "Running Man Nebula",
    "view": { "raDeg": 83.88234862381103, "decDeg": -4.802654087437445, "zoomDeg": 2.285987409211436 / 0.9, "rollDeg": -62.910765905364315 },
    description: `The "Running Man Nebula" is a bright nebula that marks the top of Orion's sword. Observers think it has the shape of a person swinging their arms as they run.`,
  },
  {
    name: `Star-Forming Spine`,
    "view": { "raDeg": 83.87208882577085, "decDeg": -5.0710794728795285, "zoomDeg": 1.1751364041343924 / 0.9, "rollDeg": -18.048170546620817 },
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
    view: { raDeg: 50.62522414365003, decDeg: -37.21514824668936, zoomDeg: 6.043814450790682 / 0.9, rollDeg: 0 },
    description: "These giant radio lobes are formed by jets powered by a black hole at the center of the host galaxy, NGC 1316. Electrons spiral around the tangled magnetic fields, glowing in radio light. This source gets its name because it is the brightest radio source in the constellation Fornax.",
    comparisons: ["tourE-radio"],
  },
  {
    name: "Dusty Galaxy Center",
    view: { "raDeg": 50.67317678014331, "decDeg": -37.20847092915316, "zoomDeg": 0.2746851969881924 / 0.9, "rollDeg": -57.353075292595605 },
    description: "At the center of this galaxy, NGC 1316, lies a supermassive black hole with a mass about 150 million times our Sun. You can see lanes of dust cutting across the center, likely from galaxies that have merged into NGC 1316, contributing new fuel for the black hole. The dust lanes are especially clear in the Hubble comparison image.",
    comparisons: ["tourE-hubble"],
  },
  {
    name: "A Calm Companion",
    view: { "raDeg": 50.688952423771525, "decDeg": -37.10184093052386, "zoomDeg": 1.0273363939621278 / 0.9, "rollDeg": -57.353075292595605 },
    description: "Scientists are uncertain whether this galaxy, NGC 1317, is interacting with its larger neighbor, or if they just look close together because they both lie along the same direction. The lack of distortion in the structure of NGC 1317 seems to indicate that these galaxies are not merging yet. Further analysis of the new Roman image may help shed more light on this question.",
  },
  {
    name: `Galaxy "Extras"`,
    "view": { "raDeg": 50.91412197848172, "decDeg": -36.89508455076595, "zoomDeg": 0.3021537166870116 / 0.9, "rollDeg": -57.353075292595605 },
    description: "This pretty group of background galaxies are threatening to steal the show.",
  },
  {
    name: `Galaxy Mergers`,
    "view": { "raDeg": 51.12826952013597, "decDeg": -37.01154699540281, "zoomDeg": 0.07040816439719881 / 0.9, "rollDeg": -57.353075292595605 },
    description: "At least three galaxies are in the process of merging. You can see the spiral arms unfurling and leaving tails of gas behind.",
  },
];


// abell 3128 cluster
export const objectsOfInterestA: ObjectOfInterest[] = [
  {
    name: "Jellyfish Galaxy",
    "view": { "raDeg": 52.58604592008851, "decDeg": -52.51700112148179, "zoomDeg": 0.11401127852723013 / 0.9, "rollDeg": -75.00017538262472 },
    description: `The interaction of these two galaxies is causing the gas and stars to be stripped away, making the top galaxy look like a jellyfish.`
  },
  {
    name: "Distant Galaxy Cluster",
    "view": { "raDeg": 52.74253744587628, "decDeg": -52.4688370329289, "zoomDeg": 0.3892692699148747 / 0.9, "rollDeg": -75.00017538262472 },
    description: `Behind A3128 is a much more distant galaxy cluster, at 5 billion light years away. Its galaxies are a different color from those in A3128 due to their light getting more redshifted.`
  },
  {
    name: "Gravitational Lens Arc",
    "view": {raDeg: 52.73619449244757, decDeg: -52.47127598178642, zoomDeg: 0.04216751551390705 / 0.9, rollDeg: -75.00017538262472},
    description: `A galaxy behind the Distant Galaxy Cluster appears as an arc because its light has been bent by the very strong gravity from the Distant Galaxy Cluster. This phenomenon is called "gravitational lensing."`
  },
  {
    name: "Galaxy with Shells",
    "view": { "raDeg": 53.04718581456632, "decDeg": -52.53114707887386, "zoomDeg": 0.09054561718483661 / 0.9, "rollDeg": -69.04141431326423 },
    description: "Galaxies that swallow up very small neighboring galaxies can develop these layered shells when the stars of the smaller galaxy fall past the center of the larger galaxy and swing back and forth, like marbles rolling in a tall bowl.",
  },
  {
    name: "Pretty Pair of Galaxies",
    "view": { "raDeg": 52.888183901288585, "decDeg": -52.732365814641824, "zoomDeg": 0.1951329756915035 / 0.9, "rollDeg": -69.04141431326423 },
    description: "The galaxy on the right looks like it's wearing colorful beads on a string across its top.",
  },
  {
    name: "Double-Ringed Barred Galaxy",
    "view": { "raDeg": 52.38620817290803, "decDeg": -52.45358887029342, "zoomDeg": 0.11689255818438382 / 0.9, "rollDeg": -75.00017538262472 },
    description: "On the left is a lenticular galaxy with inner and outer rings, next to a another galaxy viewed from the side.",
  },
  {
    name: "Picture Perfect Spirals",
    "view": { "raDeg": 52.82682812636267, "decDeg": -52.2039588136425, "zoomDeg": 0.08084791759445212 / 0.9, "rollDeg": -75.00017538262472 },
    description: "When galaxies overlap in the sky like these two, it can be hard to tell if they are actually close together or if they only look that way because they lie in the same direction. These two galaxies may collide eventually, unraveling the spiral arms and distorting their shapes, but their seemingly intact structure hints that this process has not begun yet.",
  },
  {
    name: "Galactic Chaos",
    "view": { "raDeg": 52.34740474157934, "decDeg": -52.94260556088552, "zoomDeg": 0.3208464892981143 / 0.9, "rollDeg": -75.00017538262472 },
    description: "So much is happening in this region. The group of colliding galaxies to the right is leaving behind a trail of gas.",
  },
  
];
