<template>
  <!-- the info sheet's "Roman's Science" page. (Its type and page-link styles are RomanFirstLook's, shared with
       the user guide) -->
  <button
    type="button"
    class="info-sheet-page-link"
    @click="emit('open-user-guide')"
  >
    New here? How to use this app ›
  </button>
  <h1>The Roman Mission</h1>
  <h2>Live Events Dec 7, 2026</h2>
  <ul>
    <li> Watch NASA's unveiling online at:
      <a
        href="https://www.nasa.gov/live"
        target="_blank"
        rel="noopener noreferrer"
      >https://www.nasa.gov/live</a>, 3:30pm ET.
    </li>
    <li>
      Catch the live domecast from the INTUITIVE Planetarium at the U.S. Space and Rocket Center, 8:00pm ET. <a
        href="https://youtube.com/live/pOMsWtjWYOU?feature=share"
        target="_blank"
        rel="noopener noreferrer"
      >Live YouTube Link</a>
    </li>
  </ul>
  <v-container
    v-if="imagesLoaded.some((loaded) => loaded)"
    class="pa-0"
  >
    <h2 class="user-guide-header">About Roman Space Telescope</h2>
    <div class="background-header-image"></div>
    <p class="image-credit">
      <cite>
        Roman Space Telescope Image Credit:
        <a
          href="https://science.nasa.gov/gallery/roman-space-telescope-illustrations/"
          target="_blank"
          rel="noopener noreferrer"
        >NASA</a>
      </cite>
    </p>
    <p>
      NASA’s Nancy Grace Roman Space Telescope pairs a large field of view with crisp infrared vision to scan vast, deep swaths of sky. This flagship mission is helping astronomers explore dark matter, dark energy, and exoplanets. From objects in our outer solar system and exploding stars to growing black holes and galaxies by the billions, very little will be beyond Roman’s reach. The mission launched on Aug. 30, 2026 from NASA’s Kennedy Space Center in Florida. 
    </p>
    <h2 class="user-guide-header">Who was Nancy Grace Roman?</h2>
    <div class="background-roman-image"></div>
    <p class="image-credit">
      <cite>
        Nancy Grace Roman Image Credit:
        <a
          href="https://www.flickr.com/photos/nasahubble/27154773097/"
          target="_blank"
          rel="noopener noreferrer"
        >NASA GSFC</a>
      </cite>
    </p>
    <p>
      Dr. Nancy Grace Roman (1925-2018) was NASA’s first chief astronomer and one of the architects of the agency’s modern science program. Dr. Roman championed space-based observatories that could study the universe above Earth’s hazy atmosphere while making their data broadly available to the scientific community. While she’s known as the “mother” of the Hubble Space Telescope, Dr. Roman played an even broader role as the driving force behind NASA’s entire Great Observatories program, which included Hubble along with the Chandra X-ray Observatory and the retired Compton Gamma Ray Observatory and Spitzer Space Telescope. Together, these observatories have transformed astronomy by allowing scientists to study the universe across much of the electromagnetic spectrum, from infrared to gamma rays. Dr. Roman’s vision and leadership laid the foundation for generations of space telescopes that continue to expand humanity’s understanding of the cosmos. 
    </p>
    <v-spacer class="end-spacer"></v-spacer>
  </v-container>
  <v-container
    v-else
    class="pa-0"
  >
    <p>Come back Dec 7, 3:30pm EDT to learn more!</p>
  </v-container>

</template>

<script setup lang="ts">
defineProps<{
  imagesLoaded: boolean[];
}>();

const emit = defineEmits<{
  /** the "How to use this app" link: the parent switches the sheet to the user guide */
  "open-user-guide": [];
}>();
</script>
