<template>
  <!-- the info sheet's "User Guide" page. (Its type and page-link styles are RomanFirstLook's, shared with Roman's
       science) -->
  <button
    type="button"
    class="info-sheet-page-link"
    @click="emit('open-science')"
  >
    ‹ Back to Roman's science
  </button>
  <h1>User Guide</h1>
  <v-container class="pa-0">
    <p>
      This
      <a
        href="https://www.worldwidetelescope.org/home"
        target="_blank"
        rel="noopener noreferrer"
      >WorldWide Telescope</a>
      (WWT) interactive visualization provides a contextual, deep dive into the stunning new imagery
      from the Nancy Grace Roman Space Telescope.
    </p>
    <h2 class="user-guide-header">Navigation & Information</h2>
    <ul class="text-list mx-5">
      <li>To navigate the WWT view, use the following controls:</li>
    </ul>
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
        class="pt-1"
      >
        <strong>{{ touchscreen ? "press + drag" : "click + drag" }}</strong>
        {{ touchscreen ? "" : "or" }} <strong>{{ touchscreen ? "" : "W-A-S-D" }}</strong>
        {{ touchscreen ? "" : "keys" }}<br />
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
        class="pt-1"
      >
        <strong>{{ touchscreen ? "pinch in and out" : "scroll in and out" }}</strong>
        {{ touchscreen ? "" : "or" }} <strong>{{ touchscreen ? "" : "I-O" }}</strong>
        {{ touchscreen ? "" : "keys" }}<br />
      </v-col>
    </v-row>
    <v-row>
      <v-col class="pt-0">
        <ul class="text-list mx-5">
          <li v-if="imagesLoaded.every((loaded) => loaded)">
            <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> the
            <strong>Go to Image {{ topLevelPlaces[(mode + 1) % topLevelPlaces.length]?.get_name() }}</strong> button in
            the upper right to switch the view to that image.
          </li>
          <li>
            <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> on an object
            <strong>Image Thumbnail</strong> or <strong>Label</strong> to pan to that object.
          </li>
          <li>
            <strong>Double-{{ touchscreen ? "tap" : "click" }}</strong> on an object
            <strong>Image Thumbnail</strong> or <strong>Label</strong> to move instantly to that object.
          </li>
          <li>
            <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> on the object
            <strong>Information Box</strong> in the lower left to learn more about it.
          </li>
        </ul>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <h2 class="user-guide-header">Main View Buttons</h2>
        <ul class="text-list mx-5">
          <li>
            <font-awesome-icon
              class="bullet-icon"
              icon="info"
              size="lg"
            ></font-awesome-icon>
            open or close this information panel
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon"
              icon="video"
              size="lg"
            ></font-awesome-icon>
            view a video tutorial about this visualization
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon"
              icon="expand"
              size="lg"
            ></font-awesome-icon>
            toggle fullscreen mode ( view only the imagery with no user interface.)
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon"
              icon="compress"
              size="lg"
            ></font-awesome-icon>
            return to the normal user interface.
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon"
              icon="sliders"
              size="lg"
            ></font-awesome-icon>
            open more control options
          </li>
        </ul>
        <h2 class="user-guide-header mt-5">Controls</h2>
        <ul class="text-list mx-5">
          <li>
            <strong>Roman View</strong>: Display or hide the outline of Roman's field of view, the area of
            sky it sees at once.
          </li>
          <li>
            <strong>Compare: Webb, Hubble</strong>: Display or hide outlines of the Webb and Hubble
            telescopes' fields of view, for comparison with Roman's.
          </li>
          <li><strong>Points of Interest</strong>: Display or hide the labels that mark points of interest in the view.</li>
          <li>
            <strong>Region Circle</strong>: When you are zoomed in, display or hide a circle around the
            point of interest nearest the center of the view.
          </li>
          <li>
            <strong>Opacity</strong>: Display or hide the opacity slider that lets you compare
            the new Roman imagery with a background sky from NOIRLab and the Digitized Sky Survey.
          </li>
          <li>
            <strong>Scale Bar</strong>: Display or hide the scale bar that contextualizes how much of
            the sky you are seeing.
          </li>
        </ul>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <div class="credits">
          <h2>Credits:</h2>
          <p>
            Roman imagery and informational text provided by
            <strong><a href="https://nasa.gov/">NASA</a></strong>.
          </p>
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
              href="https://www.cosmicds.cfa.harvard.edu/"
              target="_blank"
              rel="noopener noreferrer"
            >CosmicDS</a>
          </h3>
          <p>Alyssa Goodman</p>
          <p>Pat Udomprasert</p>
          <p>Jon Carifio</p>
          <p>John Lewis</p>

          <h3>
            <a
              href="https://www.worldwidetelescope.org/home"
              target="_blank"
              rel="noopener noreferrer"
            >WorldWide Telescope</a>
          </h3>
          <p>Peter Williams</p>
          <p>Jon Carifio</p>
          <p>David Weigel</p>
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
import { Place } from "@wwtelescope/engine";
import { supportsTouchscreen } from "@cosmicds/vue-toolkit";

defineProps<{
  imagesLoaded: boolean[];
  topLevelPlaces: Place[];
  mode: number;
}>();

const emit = defineEmits<{
  /** the "Back to Roman's science" link: the parent switches the sheet back */
  "open-science": [];
}>();

const touchscreen = ref(supportsTouchscreen());
</script>
