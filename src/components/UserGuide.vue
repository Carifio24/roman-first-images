<template>
  <!-- the info sheet's "User Guide" page. (Its type and page-link styles are RomanFirstLook's, shared with Roman's
       science) -->
  <button
    type="button"
    class="info-sheet-page-link"
    @click="emit('open-science')"
  >
    ‹ Back to The Roman Mission
  </button>
  <h1>User Guide</h1>
  <v-container class="pa-0">
    <p>
      This
      <a
        href="https://www.cosmicds.cfa.harvard.edu"
        target="_blank"
        rel="noopener noreferrer"
      >Cosmic Data Story</a>
      provides a contextual, deep dive into the stunning new imagery from the Nancy Grace Roman Space Telescope. You can compare Roman's First Images with observations from other telescopes in space and on the ground.
    </p>
    <p>
      This app is powered by the <a
        href="https://www.worldwidetelescope.org"
        target="_blank"
        rel="noopener noreferrer"
      >WorldWide Telescope</a> (WWT) visualization engine managed by the Center for Astrophysics | Harvard & Smithsonian.
    </p>
    <p>
      When the app opens, choose <strong>Guide Me</strong> to start with a guided tour of the Carina Nebula image, or
      <strong>Let Me Explore</strong> to pick any image and look around on your own.
    </p>
    <h2 class="user-guide-header">Sky Navigation</h2>
    <p>
      To navigate the WWT view, use the following controls:
    </p>
    <v-row
      align="center"
      class="mt-2 mx-3"
    >
      <v-col cols="4">
        <v-chip
          label
          variant="outlined"
        >
          Pan
        </v-chip>
      </v-col>
      <v-col
        cols="8"
        class="py-1"
      >
        <template v-if="!touchscreen">
          <strong>click + drag</strong><br>
          or<br>
          <strong>W-A-S-D</strong> keys
        </template>
        <template v-else>
          <strong>press + drag</strong>
        </template>
      </v-col>
    </v-row>
    <v-row
      align="center"
      class="mx-3"
    >
      <v-col cols="4">
        <v-chip
          label
          variant="outlined"
        >
          Zoom
        </v-chip>
      </v-col>
      <v-col
        cols="8"
        class="py-1"
      >
        <template v-if="!touchscreen">
          <strong>scroll in or out</strong><br>
          or<br>
          <strong>I-O</strong> keys
        </template>
        <template v-else>
          <strong>pinch in or out</strong>
        </template>
      </v-col>
    </v-row>
    <v-row
      align="center"
      class="mx-3"
    >
      <v-col cols="4">
        <v-chip
          label
          variant="outlined"
        >
          Rotate
        </v-chip>
      </v-col>
      <v-col
        cols="8"
        class="py-1"
      >
        <template v-if="!touchscreen">
          <strong>ctrl + click + drag</strong><br>
          or<br>
          <strong>Q-E</strong> keys
        </template>
        <template v-else>
          <strong>2-finger twist</strong>
        </template>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <h2 class="user-guide-header">Main View Buttons</h2>
        <p>
          On a tall, narrow screen (such as a phone held upright), these buttons are along the bottom. On a wide screen, they're down the left side. 
        </p>
        <p>
          Press a button again to close an open item.
        </p>
        <ul class="text-list icon-list">
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="signs-post"
              size="lg"
            ></font-awesome-icon>
            <strong>Tour</strong>: take a guided tour of the current image
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="images"
              size="lg"
            ></font-awesome-icon>
            <strong>Pick Image</strong>: choose another of Roman's First Images to view!
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="lightbulb"
              size="lg"
            ></font-awesome-icon>
            <strong>About Image</strong>: learn more about the current image
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="info"
              size="lg"
            ></font-awesome-icon>
            <strong>More Info</strong>: read about the Roman mission, or open this User Guide
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="sliders"
              size="lg"
            ></font-awesome-icon>
            <strong>Controls</strong>: show or hide display options
          </li>
        </ul>
        <p v-if="touchscreen">
          On a tall, narrow screen, <strong>swipe down</strong> on the strip at the top of the panel to tuck
          it away while you look at the image, and <strong>swipe up</strong> to bring it back.
        </p>

        <h2 class="user-guide-header">Buttons on the Sky</h2>
        <ul class="text-list icon-list">
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="house"
              size="lg"
            ></font-awesome-icon>
            <strong>Back to Full Image</strong> (top left): return to the whole image, the way it first appeared. It
            appears once you have moved away from that view. <strong>Double-{{ touchscreen ? "tap" : "click" }}</strong>
            it to jump there instantly.
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="share-nodes"
              size="lg"
            ></font-awesome-icon>
            <strong>Share this view</strong> (top right): get a link and a QR code that open the app to exactly what
            you're looking at, or download the view as an image.
          </li>
          <li>
            <strong>Image Name Label</strong> (top center): {{ touchscreen ? "tap" : "click" }} it to pick another image and jump there instantly.
          </li>
        </ul>

        <h2 class="user-guide-header">About Image</h2>
        <ul class="text-list">
          <li>Read the story behind the image in view, with its credits.</li>
          <li>Galaxy Cluster Abell 3128 has more than one version. Use the switch at the top to change between the color image and the grism image.</li>
        </ul>

        <h2 class="user-guide-header">Image Actions</h2>
        There are multiple ways to change the image you are viewing.
        <ul class="text-list">
          <li v-if="imagesLoaded.every((loaded) => loaded)">
            <strong>{{ touchscreen ? "Tap " : "Click " }}</strong>
            <font-awesome-icon
              class="button-icon"
              icon="images"
              title="Pick Image"
            ></font-awesome-icon>
            in the main button bar to choose another image. <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> your chosen image to fly there, or
            <strong>double-{{ touchscreen ? "tap" : "click" }}</strong> it to jump there instantly.
          </li>
          <li v-if="imagesLoaded.every((loaded) => loaded)">
            <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> the top image label to select and jump instantly to another image.
          </li>
          <li>
            Zoom out in the sky. <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> an image's <strong>label</strong> to fly to
            it, or <strong>double-{{ touchscreen ? "tap" : "click" }}</strong> the label to jump there instantly.
          </li>
        </ul>

        <h2 class="user-guide-header">Points of Interest</h2>
        If "Points of Interest" is checked in the Controls, you will see labels overlaid on the Roman images.

        <ul class="text-list">
          <li><strong>{{ touchscreen ? "tap" : "click" }}</strong> an object's <strong>label</strong> to fly to
            and read about it.</li>
          <li>Places with
            <font-awesome-icon
              icon="image"
              title="picture"
            ></font-awesome-icon> have an image from another telescope to compare. Use the slider that appears to fade between it and the Roman image.
          </li>
          <li>Places with
            <font-awesome-icon
              icon="images"
              title="pictures"
            ></font-awesome-icon> have multiple comparison images. Use the dropdown menus on the slider labels to toggle between them.
          </li>
          <li>An object's card describes the object and, when there is one, the comparison image (under
            <strong>About Hubble Image</strong>, <strong>About Webb Image</strong> and so on).</li>
          <li>When an object is selected, place labels for all other objects will be hidden. Close the object card (the
            <strong>&times;</strong> in its corner, or the small <strong>&times;</strong> on the object's label) to bring
            back the other labels.</li>
          <li>If you move the object out of view, its card turns gray. <strong>Recenter Object</strong> on the card
            brings it back.</li>
        </ul>
        <h2 class="user-guide-header mt-5">Controls</h2>
        <ul class="text-list">
          <li><strong>Points of Interest</strong>: show or hide the labels on the images and objects in them.</li>
          <ul>
            <li>
              <strong>Region Circle</strong>: show or hide a circle showing an approximate boundary of a place. It is only active if you have selected an object.
            </li>
          </ul>
          <li>
            <strong>Coordinates</strong>: show the sky coordinates (RA and Dec) at the center of the view, marked with
            a crosshair. Not available on phones.
          </li>
          <li>
            <strong>Compare</strong>:
            <ul>
              <li>
                <strong>Comparison Images</strong>: show a menu at the top of the screen listing all available images from other
                telescopes that you can compare with the current Roman image. Choosing one flies to it and opens its
                object's card. Not available on phones.
              </li>
              <li>
                <strong>Opacity Slider</strong>: show or hide the slider that fades between two different images (Roman vs. background sky; or comparison image vs. Roman / background sky). When a choice is available, a carat will appear on the slider labels. Use the menus to choose which images the slider fades between. (The Opacity slider will always be shown when a comparison image is chosen.)
              </li>
            </ul>
          </li>
          <li>
            <strong>Camera Outlines</strong>: show or hide the outlines of telescopes' fields of view.
            <ul>
              <li>
                <strong>Roman</strong>: the outline showing the area of sky Roman's Wide Field Instrument (WFI) can see at once.
              </li>
              <li>
                <strong>Webb</strong>: the outline for Webb's Near Infrared Camera (NIRCam).
              </li>
              <li>
                <strong>Hubble</strong>: the outline for Hubble's Advanced Camera for Surveys (ACS).
              </li>
            </ul>
          </li>
          <li>
            <strong>Adjust Image</strong>: show sliders for adjusting the brightness and contrast of the image in view. The
            <v-icon
              class="button-icon"
              icon="mdi-restore"
              size="1em"
              title="Reset"
            ></v-icon>
            button beside it or unchecking the box puts the levels back to their default.
          </li>
        </ul>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <div class="credits">
          <h2>App Credits</h2>
          <p>
            Roman imagery, informational text about the mission and Nancy Grace Roman, and suggestions for Points of
            Interest to highlight were provided by the
            <strong><a href="https://science.nasa.gov/mission/roman-space-telescope/first-images/">NASA Roman First Images</a></strong> team.
          </p>
          <h3>
            <a
              href="https://www.cosmicds.cfa.harvard.edu/"
              target="_blank"
              rel="noopener noreferrer"
            >Cosmic Data Stories</a>
          </h3>
          <p>Patricia Udomprasert</p>
          <p>Jonathan Carifio</p>
          <p>John Lewis</p>
          <p>Alyssa Goodman</p>
          <p>With recommendations from Harry Houghton, Susan Sunbury, Mary Dussault, and Erika Wright on the user experience and learning goals.</p>
          <p>Cosmic Data Stories is part of NASA's 
            <a 
              href="https://science.nasa.gov/learn/" 
              target="_blank" 
              rel="noopener noreferrer"
            >Science Activation</a> program.</p>
          <h3>
            <a
              href="https://www.rocketcenter.com/INTUITIVEPlanetarium"
              target="_blank"
              rel="noopener noreferrer"
            ><em>INTUITIVE</em>&reg; Planetarium at the U.S. Space & Rocket Center</a>
          </h3>
          <p>David Weigel</p>

          <h3>
            <a
              href="https://www.worldwidetelescope.org/home"
              target="_blank"
              rel="noopener noreferrer"
            >WorldWide Telescope</a>
          </h3>
          <p>Jonathan Carifio</p>
          <p>David Weigel</p>
          <p>Peter Williams</p>

          <h2>Roman Image Credits</h2>
          <ul>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/carina-nebula-complex/">Carina Nebula Complex</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/fornax-a/">Fornax A</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/abell-3128/">Abell 3128</open-in-new><br>
                Image: NASA, Caltech/IPAC, STScI; Image Processing: Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/galactic-center/">Galactic Center</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/orion-nebula/">Orion Nebula</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/large-magellanic-cloud/">Large Magellanic Cloud</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC), Rachel Akeson (Caltech/IPAC), Andrea Bellini (STScI)
              </p>
            </li>
          </ul>
        </div>
        <v-spacer class="end-spacer"></v-spacer>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <funding-acknowledgement />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { supportsTouchscreen } from "@cosmicds/vue-toolkit";
import OpenInNew from "./OpenInNew.vue";

defineProps<{
  imagesLoaded: boolean[];
}>();

const emit = defineEmits<{
  /** the "Back to Roman's science" link: the parent switches the sheet back */
  "open-science": [];
}>();

const touchscreen = ref(supportsTouchscreen());
</script>

<style scoped lang="less">
// more specific than TabbedSheet's `.tab-page details` margin, which would otherwise win
.credits details.image-credits {
  margin-top: 1.5em;
}

// a collapsible credits list: keep the heading on the same line as the disclosure triangle
.credits summary {
  cursor: pointer;

  h3 {
    display: inline;
  }
}

</style>
