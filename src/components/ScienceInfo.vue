<template>
  <v-container
    v-if="imagesLoaded.some((loaded) => loaded)"
    class="pa-0"
  >
    <p>
      This text is excerpted from the
      <a
        href="https://www.nasa.gov/news-release/nasa-invites-media-public-to-view-roman-telescopes-first-images/"
        target="_blank"
        rel="noopener noreferrer"
      >Roman's First Images Press Release</a>. See the full release for more information.
    </p>
    <h2 class="user-guide-header">About Roman Space Telescope</h2>
    <div class="background-header-image"></div>
    <p>
      paragraph
    </p>
    <p>
      paragraph
    </p>
    <p>
      paragraph
    </p>
    <h2 class="user-guide-header">Who was Nancy Grace Roman?</h2>
    <p class="pb-5">
      paragraph
    </p>
    <div class="background-roman-image"></div>
    <p>
      <cite>
        Roman Space Telescope Image Credit: NASA
        <a
          href="https://science.nasa.gov/gallery/roman-space-telescope-illustrations/"
          target="_blank"
          rel="noopener noreferrer"
        >Link to original</a> </cite><br />
      <cite>
        Nancy Grace Roman Image Credit: NASA Goddard Space Flight Center.
        <a
          href="https://www.flickr.com/photos/nasahubble/27154773097/"
          target="_blank"
          rel="noopener noreferrer"
        >Link to original (NASA Hubble Flickr)</a>
      </cite>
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
