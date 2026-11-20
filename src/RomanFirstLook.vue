<template>
  <v-app
    id="app"
    :style="cssVars"
    :class="[kiosk ? 'kiosk' : '']"
  >
    <div id="main-content">
      <WorldWideTelescope :wwt-namespace="wwtNamespace"></WorldWideTelescope>

      <wwt-tracked-content
        v-for="(place, index) in lowerLevelPlaces"
        :key="index"
        :place="place"
        :name="place.get_name()"
        :offset-ra="offsets[place.get_name()]?.raOff ?? 0"
        :offset-dec="offsets[place.get_name()]?.decOff ?? 0"
        :visible="showLabels && !atTopLevel"
        @click="handleSelection(place, 'click')"
        @dblclick="handleSelection(place, 'dblclick')"
      >
        <span :class="['tracked-places', { star: place.angularSize < 0.02 }]">
          {{ place.get_name() }}
        </span>
      </wwt-tracked-content>

      <wwt-tracked-content
        v-for="(place, index) in topLevelPlaces"
        :key="index"
        :place="place"
        :name="place.get_name()"
        :offset-ra="offsets[place.get_name()]?.raOff ?? 0"
        :offset-dec="offsets[place.get_name()]?.decOff ?? 0"
        :visible="showLabels && atTopLevel"
        @click="handleSelection(place, 'click')"
        @dblclick="handleSelection(place, 'dblclick')"
      >
        <span class="tracked-places top-level-place">
          {{ place.get_name() }}
        </span>
      </wwt-tracked-content>

      <wwt-tracked-content
        v-for="(object, index) in currentObjectsOfInterest"
        :key="`${mode}-${index}`"
        :ra="object.ra"
        :dec="object.dec"
        :name="object.name"
        :visible="showLabels"
      >
        <span class="tracked-places">
          {{ object.name }}
        </span>
      </wwt-tracked-content>

      <splash-screen
        v-model="showSplashScreen"
        title="Roman First Look"
        :css-vars="cssVars"
        @close="closeSplashScreen"
      ></splash-screen>

      <transition name="fade">
        <div
          v-show="isLoading"
          id="modal-loading"
          class="modal"
        >
          <div class="container">
            <div class="spinner"></div>
            <p>Loading …</p>
          </div>
        </div>
      </transition>

      <!-- This block contains the elements (e.g. icon buttons displayed at/near the top of the screen -->

      <div id="top-content">
        <div
          id="left-buttons"
          v-hide="hideUI"
        >
          <folder-view
            v-show="folder.get_children()?.length ?? 0 > 0"
            :class="['folder-view', smallSize ? 'folder-view-tall' : '']"
            :root-folder="folder"
            :background-color="accentColor"
            :thumbnail-color="thumbnailColor"
            :highlight-color="highlightColor"
            :text-color="textColor"
            flex-direction="column"
            :start-expanded="!smallSize"
            @select="({ item, type }) => handleSelection(item, type)"
          >
            <template #header="{ toggleExpanded, expanded, contentId }">
              <button
                type="button"
                class="fv-header"
                :aria-expanded="expanded"
                :aria-controls="contentId"
                @click="toggleExpanded()"
              >
                <span>Explore</span>
                <font-awesome-icon
                  :icon="expanded ? 'chevron-up' : 'chevron-down'"
                  aria-hidden="true"
                />
              </button>
            </template>
          </folder-view>
        </div>
        <div
          id="center-buttons"
          v-hide="hideUI"
        >
          <v-slider
            v-if="!smallSize && showSlider && mainImageInView"
            v-model="opacity"
            :min="0"
            :max="100"
            color="secondary"
            class="opacity-slider"
            hide-details
          >
            <template #prepend> NOIRLab All-Sky/DSS </template>
            <template #append>
              {{ store.foregroundImageset?.get_name() }}
            </template>
          </v-slider>
        </div>
        <div id="right-buttons">
          <v-select
            v-if="!fullscreen && topLevelPlaces.length > 1"
            class="goto-other-image"
            :model-value="mode"
            :items="topLevelPlaces.map((place, index) => ({ title: place.get_name(), value: index }))"
            hide-details
            density="compact"
            @update:model-value="(index: number) => gotoMainImage(index, instantGoto)"
          />
          <v-checkbox
            v-model="instantGoto"
            class="pointer-events-auto"
            label="Instant Goto"
            :color="accentColor2"
            hide-details
            density="compact"
          />
          <div>
            <div v-if="!hideUI">
              <icon-button
                id="info-icon"
                v-model="showTextSheet"
                icon="info"
                :color="accentColor2"
                tooltip-text="Show information"
                tooltip-location="start"
              >
              </icon-button>
            </div>
            <div v-if="!hideUI">
              <icon-button
                v-model="showTour"
                icon="signs-post"
                :color="accentColor2"
                tooltip-text="Show tour"
                tooltip-location="start"
              >
              </icon-button>
            </div>
            <div v-if="!(hideUI || kiosk)">
              <icon-button
                v-model="showVideoSheet"
                icon="video"
                :color="accentColor2"
                tooltip-text="Watch video"
                tooltip-location="start"
              >
              </icon-button>
            </div>
            <icon-button
              v-if="!(kiosk && fullscreen)"
              id="fullscreen-icon"
              :icon="fullscreen ? 'compress' : 'expand'"
              :color="accentColor2"
              :tooltip-text="`${fullscreen ? 'Exit' : 'Make'} fullscreen`"
              tooltip-location="start"
              @activate="fullscreen = !fullscreen"
            >
            </icon-button>
            <div
              id="options"
              v-hide="hideUI"
            >
              <div id="options-top-row">
                <icon-button
                  id="options-toggle"
                  :icon="showOptions ? 'chevron-up' : 'sliders'"
                  :color="accentColor2"
                  tabindex="0"
                  :border="false"
                  background-color="transparent"
                  @activate="showOptions = !showOptions"
                ></icon-button>
              </div>
              <div
                v-if="showOptions"
                id="options-content"
              >
                <v-checkbox
                  v-model="showLabels"
                  label="Object Labels"
                  :color="accentColor2"
                  hide-details
                  density="compact"
                ></v-checkbox>
                <v-checkbox
                  v-model="showCircle"
                  label="Region Circle"
                  :color="accentColor2"
                  hide-details
                  density="compact"
                ></v-checkbox>
                <v-checkbox
                  v-model="showScalebar"
                  label="Scale Bar"
                  :color="accentColor2"
                  hide-details
                  density="compact"
                ></v-checkbox>
                <v-checkbox
                  v-if="!smallSize"
                  v-model="showSlider"
                  label="Opacity Slider"
                  :color="accentColor2"
                  hide-details
                  density="compact"
                ></v-checkbox>
                <v-checkbox
                  v-if="false"
                  v-model="showConstellations"
                  label="Constellations"
                  :color="accentColor2"
                  hide-details
                  density="compact"
                ></v-checkbox>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        v-show="showPlaceHighlights"
        :class="['place-info', smallSize ? 'place-info-tall' : '']"
      ></div>

      <!-- This block contains the elements (e.g. the project icons) displayed along the bottom of the screen -->

      <div
        id="bottom-content"
        v-hide="hideUI"
      >
        <scalebar
          :width="1920"
          :breakpoints="breakpoints"
          :visible="showScalebar && !zooming"
          class="scalebar"
        ></scalebar>
        <div
          v-if="!smallSize"
          id="body-logos"
        >
          <credit-logos
            :default-logos="['cosmicds', 'wwt']"
            :extra-logos="extraLogos"
          />
        </div>
        <infobox
          v-hide="hideUI"
          :class="[{ 'with-scalebar': showScalebar }, { 'small-size': smallSize }]"
          :place="currentPlace"
          :small="smallSize"
        >
        </infobox>
        <div class="perma-credit">Image Credit: Roman Space Telescope/NASA</div>
      </div>

      <div
        v-if="!imagesLoaded.some((loaded) => loaded) && showComingSoon"
        id="coming-soon"
      >
        <!-- close icon -->
        <font-awesome-icon
          id="close-coming-soon"
          icon="times"
          size="lg"
          tabindex="0"
          @click="showComingSoon = false"
          @keyup.enter="showComingSoon = false"
        ></font-awesome-icon>
        <div class="coming-soon-text">
          <h1>Coming Soon!</h1>
          <p>
            Please <strong>REFRESH</strong> this page after June 23, 2025, 11:20am EDT to load the Rubin First Look
            imagery.
          </p>
          <p>
            For now, you can explore this full-sky image from NOIRLab and the Digital Sky Survey and get used to
            navigating around the sky in WorldWide Telescope.
          </p>
        </div>
      </div>

      <!-- This dialog contains the video that is displayed when the video icon is clicked -->

      <v-dialog
        id="video-container"
        v-model="showVideoSheet"
        transition="slide-y-transition"
        fullscreen
      >
        <div class="video-wrapper">
          <font-awesome-icon
            id="video-close-icon"
            class="close-icon"
            icon="times"
            size="lg"
            tabindex="0"
            @click="showVideoSheet = false"
            @keyup.enter="showVideoSheet = false"
          ></font-awesome-icon>

          <iframe
            id="info-video"
            width="560"
            height="315"
            src="https://www.youtube.com/embed/ZsIkLuw2Y68?si=wOzU-B0malOA0kW1"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </v-dialog>

      <!-- This dialog contains the informational content that is displayed when the book icon is clicked -->

      <v-dialog
        v-model="showTextSheet"
        :style="cssVars"
        :class="['info-sheet', `info-sheet-${infoSheetLocation}`]"
        :scrim="false"
        persistent
        no-click-animation
        absolute
        location="end"
        :transition="infoSheetTransition"
      >
        <tabbed-sheet
          v-model:tab="infoSheetTab"
          tab-color="rgb(var(--v-theme-secondary))"
          slider-color="rgb(var(--v-theme-color-tone-2))"
          align-tabs="start"
          @close="showTextSheet = false"
        >
          <tab-page title="Roman's Science">
            <science-info :images-loaded="imagesLoaded" />
          </tab-page>
          <tab-page title="User Guide">
            <user-guide
              :images-loaded="imagesLoaded"
              :top-level-places="topLevelPlaces"
              :mode="mode"
            />
          </tab-page>
        </tabbed-sheet>
      </v-dialog>


      <transition :name="tourNotFloating ? tourTransition : 'fade-transition'">
        <div
          v-if="showTour && !showTextSheet && currentTour"
          id="tour-location"
          :class="tourNotFloating ? ['tour-docked', `tour-docked-${tourPinnedLocation}`] : 'tour-floating'"
        >
          <tour-sheet
            :key="mode"
            :tour="currentTour"
            :small-size="smallSize"
            :accent-color="accentColor2"
            :border-color="accentColor2"
            :background-color="tourNotFloating ? 'rgb(var(--v-theme-background))' : undefined"
            show-close
            @close="showTour = false"
          >
            <template #default="{ step }">
              <component
                :is="currentTourComponent"
                :step="step"
                @action="handleTourAction"
              />
            </template>
          </tour-sheet>
        </div>
      </transition>

      <splash-gesture
        v-if="showTour && onSecondTourStep"
        :class="{ 'beside-floating-tour': tourFloating }"
        :close-on-click="false"
      />

      <!-- privacy setup -->
      <v-dialog
        id="cds-privacy-policy"
        v-model="showPrivacyPolicyInfo"
        class="cds-privacy-policy__dialog"
        :scrim="false"
        max-width="400px"
        :capture-focus="false"
      >
        <CDSPrivacyPolicy
          v-model="showPrivacyPolicyInfo"
          v-model:response-opt-out="responseOptOut"
          v-model:gtag-consent="gtagConsent"
          v-focus-toggle="showDataCollectionOptOut"
          tabindex="-1"
        />
      </v-dialog>

      <!-- rating prompt, shown once a while after load (see useUserExperienceRating) -->
      <UserExperienceDialog
        :show-rating="showRatingDialog"
        :question="question"
        @dismiss="dismissRating"
        @rating="(rating) => updateUserExperienceInfo(rating, null)"
        @finish="
          (rating, comment) => {
            updateUserExperienceInfo(rating, comment);
            showRating = false;
          }
        "
        @opt-out="optOutRating"
        @what-is-this="showPrivacyPolicyInfo = true"
      />

      <v-slide-x-transition>
        <DataCollectionOptOutFooter
          v-model:show="showDataCollectionOptOut"
          v-model:show-privacy-policy="showPrivacyPolicyInfo"
          v-model:response-opt-out="responseOptOut"
        />
      </v-slide-x-transition>
    </div>
  </v-app>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { ref, computed, watch, onMounted, nextTick } from "vue";
import { useFullscreen } from "./composables/useFullscreen";
import { D2R, H2R, distance } from "@wwtelescope/astro";
import { Circle, Folder, Imageset, Place, WWTControl } from "@wwtelescope/engine";
import { ImageSetType, Thumbnail } from "@wwtelescope/engine-types";
import { GotoRADecZoomParams, engineStore } from "@wwtelescope/engine-pinia";
import {
  blurActiveElement,
  useWWTKeyboardControls,
  createTrackingTimer,
  useUserExperienceRating,
  CDSPrivacyPolicy,
  DataCollectionOptOutFooter,
} from "@cosmicds/vue-toolkit";
import UserExperienceDialog from "./privacy/UserExperienceDialog.vue";
import { useGtagConsent } from "./privacy/useGtagConsent";
import { usePrivacy } from "./privacy/usePrivacy";
import { useDisplay, useTheme } from "vuetify";
import { type ItemSelectionType } from "./types";

type SheetType = "text" | "video";
type CameraParams = Omit<GotoRADecZoomParams, "instant">;
export interface RomanFirstLookProps {
  wwtNamespace?: string;
  initialCameraParams?: CameraParams;
}

const searchParams = new URLSearchParams(window.location.search);
const kiosk = searchParams.get("kiosk")?.toLowerCase() === "true";
if (kiosk) {
  document.body.classList.add("kiosk");
}

const store = engineStore();
const { raRad, decRad, zoomDeg } = storeToRefs(store);

useWWTKeyboardControls(store);

const fullscreen = useFullscreen();
const hideUI = computed(() => fullscreen.value && !kiosk);

// TODO: Determine this in a better way
const display = useDisplay();
const theme = useTheme();

withDefaults(defineProps<RomanFirstLookProps>(), {
  wwtNamespace: "roman-first-look",
});


// If we have any A/B testing flags, put them up here so they can be added to the tracking data.

const showSplashScreen = ref(searchParams.get("splash")?.toLowerCase() !== "false");

// privacy & user experience //
const STORY_NAME = "roman-first-look" as const;
const CDS_API_KEY = import.meta.env.VITE_CDS_API_KEY ?? "";
const gtagConsent = useGtagConsent(true);

/** app tracking setup */
const appTime = createTrackingTimer({ active: ref(true) });
function resetTrackingData() {
  appTime.reset();
}
function getTrackingData() {
  return {
    app_time_ms: appTime.getTotalTime(),
  };
}

const {
  createUserEntry,
  responseOptOut,
  userID,
  showDataCollectionOptOut,
  showPrivacyPolicyInfo,
  conditionalShowPrivacyDialog,
} = usePrivacy({
  apiKey: CDS_API_KEY,
  optOutKey: `${STORY_NAME}:optOut`,
  userIDKey: `${STORY_NAME}:userID`,
  storyPath: `/${STORY_NAME}`,
  resetData: resetTrackingData,
  getData: getTrackingData,
});

watch(responseOptOut, (newVal) => {
  if (newVal === false) {
    gtagConsent.value = true;
  } else if (newVal === true) {
    gtagConsent.value = false;
  }
  if (newVal !== null) { // answered: the footer's Allow / Opt Out don't close it themselves
    showDataCollectionOptOut.value = false;
  }
});

watch(showDataCollectionOptOut, (isOpen, wasOpen) => {
  // if we close it without answering, set responseOptOut to false (this is an opt out not an opt in)
  if (wasOpen && !isOpen && responseOptOut.value === null) {
    responseOptOut.value = false;
  }
});

const {
  showRating,
  question,
  dismiss: dismissRating,
  optOut: optOutRating,
  updateUserExperienceInfo,
  initializePrompt,
} = useUserExperienceRating({
  storyPrefix: STORY_NAME,
  uuid: userID,
  apiKey: CDS_API_KEY,
  responseOptOut,
  timeout: 45_000,
  questions: ["How do you like this app?"],
  mixin: true,
});

// rating's timeout runs independently of the splash/privacy dialogs, so gate its visibility on both being done first
const showRatingDialog = computed(() => showRating.value && !showSplashScreen.value && !showDataCollectionOptOut.value);


/**** END OF FRONTMATTER ****/
/*** BEGIN STORY RELATED CODE HERE ***/

const extraLogos = [
  {
    alt: "INTUITIVE Planetarium at the U.S. Space & Rocket Center",
    src: "./SpaceRocketCenterIntuitivePlanetarium-Logo-small.png",
    href: "https://www.rocketcenter.com/INTUITIVEPlanetarium",
    name: "INTUITIVE",
  },
  {
    alt: "Roman Space Telescope",
    src: "./Roman-insignia-white.png",
    href: "https://science.nasa.gov/mission/roman-space-telescope/",
    name: "Roman Space Telescope",
  },
];

const breakpoints: [number, number, string][] = [
  [15, 3.5, "~ Rubin Field of View (3.5 degrees)"],
  [4, 3.5, "Rubin Field of View (3.5 degrees)"],
  [1, 0.5, "Roman Field of View (0.8 degrees)"],
  [1, 0.5, "Full Moon (0.5 degrees)"],
  [0.25, 5 / 60, "JWST Field of View (5 arcmin)"],
  [5 / 60, 1 / 60, "1 arcmin"],
  [1 / 60, 30 / 3600, "0.5 arcmin"],
  [0, 1 / 3600, "1 arcsec"],
];

/* Properties related to device/screen characteristics */
const smallSize = computed(() => {
  return display.smAndDown.value && display.height.value > 1.2 * display.width.value;
});


const sheet = ref<SheetType | null>(null);
const layersLoaded = ref(false);
const positionSet = ref(false);
const zooming = ref(false);
const opacity = ref(100);

let zoomTimeout: ReturnType<typeof setTimeout> | null = null;
const accentColor = computed(() => theme.global.current.value.colors.primary);
const accentColor2 = computed(() => theme.global.current.value.colors.secondary);
const thumbnailColor = computed(() => theme.global.current.value.colors["surface-light"]);
const highlightColor = computed(() => theme.global.current.value.colors.highlight);
const textColor = computed(() => theme.global.current.value.colors["on-background"]);
const infoSheetTab = ref("");

import { useWtml } from "./composables/useWtmlLoader";
import { wtmlFiles } from "./hidden";

const wtmls = wtmlFiles.map((url) => useWtml(url, { addLayers: false }));
const selectedItem = ref<Thumbnail | null>(null);

const lowerLevelPlaces: Place[] = [];
const topLevelPlaces: Place[] = [];
const currentPlace = ref<Place | null>(null);
const mainImageInView = ref(false);
const instantGoto = ref(false);

type Mode = number;
const mode = ref<Mode>(0);
const folder = computed(() => {
  const folder = new Folder();
  wtmls.forEach((wtml, index) => {
    if (imagesLoaded.value[index]) {
      folder.addChildPlace(wtml.place);
    }
  });
  return folder;
});

const INFOBOX_ZOOM_CUTOFF = 25;
const SMALL_LABELS_ZOOM = 25;
let circle: Circle | null = null;
const showOptions = ref(false);
const showCircle = ref(false);
const showLabels = ref(false);
const showScalebar = ref(!smallSize.value);
const showSlider = ref(false);
const showConstellations = ref(false);
const highlightPlaceFromZoom = computed(() => zoomDeg.value < INFOBOX_ZOOM_CUTOFF);
const showPlaceHighlights = computed(
  () => !showTextSheet.value && currentPlace.value !== null && highlightPlaceFromZoom.value,
);
const atTopLevel = computed(() => zoomDeg.value > SMALL_LABELS_ZOOM);

import { useTrackedElements } from "./composables/useTrackedElements";
const _ute = useTrackedElements(store);

// Offsets are in RA/Dec
// If you pass them to :offset-x, or :offset-y instead
// offset ra will be how left/right the label is offset and
// offset dec will be how up/down the label is offset
interface Offset {
  raOff: number;
  decOff: number;
  rollDeg?: number;
}

type OffsetRecords = Record<string, Offset>;
const offsets = ref<OffsetRecords>({});

function rotateOffsetToScreen(offset: Offset): Offset {
  // Rotate the offset to the screen orientation
  const cosRoll = Math.cos((offset.rollDeg ?? 0) * D2R);
  const sinRoll = Math.sin((offset.rollDeg ?? 0) * D2R);
  return {
    raOff: offset.raOff * cosRoll + offset.decOff * sinRoll,
    decOff: -offset.raOff * sinRoll + offset.decOff * cosRoll,
  };
}

fetch("https://data1.wwtassets.org/noirlab2521/offsets.json")
  .then((response) => response.json())
  .then((data) => {
    const keys = Object.keys(data);
    keys.forEach((key) => {
      const offset = data[key] as Offset;
      // Rotate the offset to the screen orientation
      data[key] = rotateOffsetToScreen(offset);
    });
    offsets.value = data as OffsetRecords;
  })
  .catch((error) => {
    console.error("Error fetching offsets:", error);
  });

const imagesLoaded = ref<boolean[]>(Array(wtmls.length).fill(false));
const showComingSoon = ref(false);
watch(
  imagesLoaded,
  (newValue) => {
    showComingSoon.value = !newValue.some((loaded) => loaded);
  },
  { immediate: true },
);

onMounted(() => {
  store.waitForReady().then(async () => {
    // window.addEventListener('contextmenu', function(event) {
    //   event.stopImmediatePropagation();
    // }, true);

    Promise.all(wtmls.map((wtml) => wtml.ready))
      .then(() => {
        wtmls.forEach((wtml, index) => {
          const children = wtml.places;
          const highlightsFolder = new Folder();
          children?.forEach((item, index) => {
            if (item instanceof Place) {
              if (index === 0) {
                highlightsFolder.addChildPlace(item);
                topLevelPlaces.push(item);
              } 
            }
          });

          const length = highlightsFolder.get_children()?.length ?? 0;
          imagesLoaded.value = imagesLoaded.value.map((loaded, i) => (i === index ? length > 0 : loaded));
        });
      })
      .then(() => {
        positionSet.value = true;
        layersLoaded.value = true;
        gotoMainImage(mode.value, true);
      });

    store
      .loadImageCollection({
        url: "bg.wtml",
        loadChildFolders: false,
      })
      .then((bgFolder) => {
        const children = bgFolder.get_children();
        if (children !== null) {
          const item = children[0];
          if (item instanceof Imageset) {
            store.setBackgroundImageByName(item.get_name());
          }
        }
      });

    updateClosestPlace();
  }).then(() => {
    // only create users if the app successfully loads
    createUserEntry();
    initializePrompt();
  });
});

function findClosest(places: Place[]): Place | null {
  let closest = currentPlace.value;
  let closestDist = closest === null ? null : distanceFromCenter(closest);

  places.forEach((place) => {
    const dist = distanceFromCenter(place);
    if (!isNaN(dist) && (closestDist === null || dist < closestDist)) {
      closest = place;
      closestDist = dist;
    }
  });

  return closest !== null && placeInView(closest) ? closest : null;
}

const closestPlace = ref<Place | null>(null);
function updateClosestPlace() {
  currentPlace.value = findClosest(atTopLevel.value ? topLevelPlaces : lowerLevelPlaces);
  closestPlace.value = currentPlace.value;
}

const forceShowCircle = ref(false);
const _onMarkerHover = (place: Place, show: boolean) => {
  forceShowCircle.value = show;
  currentPlace.value = show ? place : closestPlace.value;
};

function updateCircle(place: Place | null) {
  if (!highlightPlaceFromZoom.value || place === null) {
    if (!forceShowCircle.value) {
      circle?.set_opacity(0);
      return;
    }
  }

  if (circle === null) {
    circle = new Circle();
    circle.set_id("infobox");
    circle.set_lineWidth(3);
    circle.set_lineColor("#ffffff");
    circle.set_skyRelative(true);
    store.addAnnotation(circle);
  }

  circle.set_opacity(showCircle.value ? 1 : 0);
  if (place === null) {
    return;
  }
  circle.setCenter(place.get_RA() * 15, place.get_dec());
  circle.set_radius(place.angularSize);
}

import { copyPlace } from "./wwt-hacks";
function gotoMainImage(index: Mode, instant = false) {
  const item = copyPlace(topLevelPlaces[index]);
  item.set_zoomLevel(zoomLevelForPlace(item) * 1.2);
  store.gotoTarget({
    place: item,
    noZoom: false,
    instant,
    trackObject: false,
  });
}

function wwtSmallestFov() {
  const renderContext = WWTControl.singleton.renderContext;
  const fovH = renderContext.get_fovAngle() * D2R;
  const fovW = (fovH * renderContext.width) / renderContext.height;
  return Math.min(fovW, fovH);
}

function zoomLevelForPlace(place: Place): number {
  // we want the wwt zoom level  to be same as the places .get_zoomLevel()
  const { width, height } = WWTControl.singleton.renderContext;
  // console.log(width, height, place.get_zoomLevel()/6 * D2R, wwtSmallestFov());
  if (width > height) {
    // landscape
    return place.get_zoomLevel();
  }
  return place.get_zoomLevel() * (height / width);
}

function distanceFromCenter(place: Place): number {
  return distance(place.get_RA() * H2R, place.get_dec() * D2R, raRad.value, decRad.value);
}

function placeInView(place: Place, fraction = 0.0): boolean {
  // checks if the center of place is in the current field of view
  // Assume the Zoom level corresponds to the size of the image
  // fraction is ~fraction of the place that must be in the current FOV
  // by default, allow 1/2 of the place to be visible and still be considered in view
  if (place == null) {
    return false;
  }
  const iset = place.get_studyImageset() ?? place.get_backgroundImageset();
  if (iset == null) {
    return false;
  }

  let dist = distanceFromCenter(place);
  const isetFov = (place.get_zoomLevel() / 6) * D2R;
  const curFov = wwtSmallestFov();

  dist += (fraction - 0.5) * isetFov;
  return dist < curFov / 2;
}

function handleSelection(item: Thumbnail, selection: ItemSelectionType) {
  if (item instanceof Imageset) {
    store.setForegroundImageByName(item.get_name());
    const type = item.get_dataSetType();
    if (type === ImageSetType.planet) {
      store.setBackgroundImageByName(item.get_name());
    }
  } else if (item instanceof Place) {
    const imageset = item.get_backgroundImageset() ?? item.get_studyImageset();
    if (imageset !== null) {
      store.setForegroundImageByName(imageset.get_name());
    }

    const instant = selection === "dblclick";
    if (selection !== "folder") {
      store.gotoTarget({
        place: item,
        noZoom: false,
        instant,
        trackObject: true,
      });
    }
  }

  selectedItem.value = item;
}

const ready = computed(() => layersLoaded.value && positionSet.value);

/* `isLoading` is a bit redundant here, but it could potentially have independent logic */
const isLoading = computed(() => !ready.value);

const infoFraction = 34;
const infoSheetLocation = computed(() => (smallSize.value ? "bottom" : "right"));
const infoSheetHeight = computed(() => (infoSheetLocation.value === "bottom" ? `${infoFraction}%` : "100%"));
const infoSheetWidth = computed(() => (infoSheetLocation.value === "bottom" ? "100%" : `${infoFraction}%`));
const infoSheetTransition = computed(() =>
  infoSheetLocation.value === "bottom" ? "dialog-bottom-transition" : "tab-reverse-transition",
);

/* This lets us inject component data into element CSS */
const cssVars = computed(() => {
  return {
    "--accent-color": accentColor.value,
    "--accent-color-2": accentColor2.value,
    "--thumbnail-color": thumbnailColor.value,
    "--app-content-height":
      (showTextSheet.value && infoSheetLocation.value === "bottom") || (tourNotFloating.value && tourPinnedLocation.value === "bottom") ? `${100 - infoFraction}vh` : "100dvh",
    "--app-content-width":
      (showTextSheet.value && infoSheetLocation.value === "right") || (tourNotFloating.value && tourPinnedLocation.value === "right") ? `${100 - infoFraction}vw` : "100dvw",
    "--info-sheet-width": infoSheetWidth.value,
    "--info-sheet-height": infoSheetHeight.value,
    "--tour-width": `${infoFraction}vw`,
    "--tour-height": `${infoFraction}vh`,
  };
});

/**
  Computed flags that control whether the relevant dialogs display.
  The `sheet` data member stores which sheet is open, so these are just
  computed wrappers around modifying/querying that which can be used as
  dialog v-model values
*/
const showTextSheet = computed({
  get() {
    return sheet.value === "text";
  },
  set(_value: boolean) {
    selectSheet("text");
  },
});

const showVideoSheet = computed({
  get() {
    return sheet.value === "video";
  },
  set(value: boolean) {
    selectSheet("video");
    if (!value) {
      const video = document.querySelector("#info-video") as HTMLVideoElement;
      video.pause();
    }
  },
});

/**
  This is convenient if there's any other logic that we want to run
  when the splash screen is closed
*/
function closeSplashScreen() {
  showSplashScreen.value = false;
  // has the user responded to the opt out? if not, show the privacy dialog
  conditionalShowPrivacyDialog();
}

function selectSheet(sheetType: SheetType | null) {
  if (sheet.value === sheetType) {
    sheet.value = null;
    nextTick(() => {
      blurActiveElement();
    });
  } else {
    sheet.value = sheetType;
  }
}

function onMove() {
  const index = topLevelPlaces.findIndex((place) => placeInView(place));
  if (index !== -1) {
    mode.value = index;
    mainImageInView.value = true;
  } else {
    mainImageInView.value = false;
  }
  updateClosestPlace();
}

function onZoomChange(newZoom: number, oldZoom: number) {
  zooming.value = Math.abs((newZoom - oldZoom) / oldZoom) > 0.01;
  updateClosestPlace();
  updateCircle(currentPlace.value);
  if (zooming.value) {
    zoomTimeout = setTimeout(() => {
      zooming.value = false;
    }, 100);
  } else if (zoomTimeout) {
    clearTimeout(zoomTimeout);
  }
}

// TODO: This is not great for performance. 
watch(raRad, (_ra: number) => onMove());
watch(decRad, (_dec: number) => onMove());
watch(zoomDeg, onZoomChange);
watch(showCircle, (_show: boolean) => updateCircle(currentPlace.value));
watch(showConstellations, (show: boolean) => {
  store.applySetting(["showConstellationFigures", show]);
  store.applySetting(["showConstellationLabels", show]);
});
watch(currentPlace, updateCircle);
watch(mode, (_newMode: Mode) => {
  opacity.value = 100;
});
watch(opacity, store.setForegroundOpacity);

// tour //
import { TourSheet, useTour, type BaseTourStepContent } from "@cosmicds/vue-toolkit";
import { tourA } from "./tour/tourA";
import { tourB } from "./tour/tourB";
import { tourC } from "./tour/tourC";
import { tourD } from "./tour/tourD";
import { tourE } from "./tour/tourE";
import { objectsOfInterest, tourComponents } from "./hidden";
import { setMainImagePlaces } from "./tour/tourActions";

setMainImagePlaces(topLevelPlaces);

const showTour = ref(false);
const tours = [tourA, tourB, tourC, tourD, tourE].map((steps) => useTour<BaseTourStepContent>({ steps }));
const currentTour = computed(() => tours[mode.value]);
const currentObjectsOfInterest = computed(() => objectsOfInterest[mode.value] ?? []);
const currentTourComponent = computed(() => tourComponents[mode.value]);
const { height, width, smAndDown } = useDisplay();

const isPortrait = computed(() => height.value >= width.value);
const ROOMY_LANDSCAPE_MIN_HEIGHT = 600;
const shortViewport = computed(() => height.value < ROOMY_LANDSCAPE_MIN_HEIGHT);
const isRoomyLandscape = computed(
  () =>
    !isPortrait.value &&
    !smAndDown.value &&
    !shortViewport.value,
);

const tourNotFloating = computed(
  () =>
    showTour.value && !showTextSheet.value &&
    !isRoomyLandscape.value,
);
const tourFloating = computed(() => showTour.value && !showTextSheet.value && isRoomyLandscape.value);
const tourPinnedLocation = computed(() => (isPortrait.value ? "bottom" : "right"));
const tourTransition = computed(() =>
  tourPinnedLocation.value === "bottom" ? "dialog-bottom-transition" : "tab-reverse-transition",
);

watch(showTour, (open) => {
  if (open) {
    currentTour.value?.goToStep(currentTour.value.stepIndex.value, true);
  }
});

const onSecondTourStep = computed(() => currentTour.value?.stepIndex.value === 1);

// the tour content components emit a string; each action they can trigger is handled here
function handleTourAction(action: string) {
  if (action === "next") {
    currentTour.value?.next();
    return;
  }
  if (action === "close") {
    showTour.value = false;
    return;
  }
  console.warn(`Unhandled tour action: ${action}`);
}
</script>

<style lang="less">
@import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=swap");

:root {
  --default-font-size: clamp(0.7rem, min(1.7vh, 1.7vw), 1.1rem);
  --default-line-height: clamp(1rem, min(2.2vh, 2.2vw), 1.6rem);
}

html {
  height: 100%;
  margin: 0;
  padding: 0;
  background-color: #000;
  overflow: hidden;

  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
  scrollbar-color: rgb(var(--v-theme-color-tone-1)) transparent;
}

body {
  position: fixed;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;

  font-family: "Source Sans 3", Helvetica, sans-serif;
  font-weight: regular;
  color: rgb(var(--v-theme-on-background));

  &.kiosk {
    a {
      pointer-events: none !important;
      text-decoration: none !important;
    }
  }
}

#main-content {
  position: fixed;
  height: var(--app-content-height);
  width: var(--app-content-width);
  overflow: hidden;

  transition: width 0.1s ease-in-out;
}

#app {
  width: 100%;
  height: 100%;
  margin: 0;
  overflow: hidden;
  font-size: 11pt;

  .wwtelescope-component {
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    border-style: none;
    border-width: 0;
    margin: 0;
    padding: 0;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.modal {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  z-index: 100;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
}

#modal-loading {
  background-color: #000;
  .container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    .spinner {
      background-image: url("https://projects.cosmicds.cfa.harvard.edu/cds-website/misc/lunar_loader.gif");
      background-repeat: no-repeat;
      background-size: contain;
      width: 3rem;
      height: 3rem;
    }
    p {
      margin: 0 0 0 1rem;
      padding: 0;
      font-size: 150%;
    }
  }
}

#top-content {
  position: absolute;
  top: 1rem;
  left: 1rem;
  width: calc(100% - 2rem);
  pointer-events: none;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

#left-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  .icon-wrapper {
    width: fit-content;
  }
}

.icon-wrapper {
  border-radius: 0.75em;
}
.svg-inline--fa {
  aspect-ratio: 1.3 / 1;
}

#right-buttons,
#right-buttons > div {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
  height: auto;
}

@media (max-width: 600px) {
  .icon-wrapper {
    font-size: 0.8em;
  }
}

#bottom-content {
  display: flex;
  flex-direction: column;
  position: fixed;
  bottom: 8px;
  right: 0;
  width: fit-content;
  align-items: flex-end;
  pointer-events: auto;
  align-items: flex-end;
  gap: 10px;
}

#body-logos {
  align-self: flex-end;
  img {
    margin-inline: 1rem;
  }
}

#body-logos a {
  margin-inline: 1rem;
}

// From Sara Soueidan (https://www.sarasoueidan.com/blog/focus-indicators/) & Erik Kroes (https://www.erikkroes.nl/blog/the-universal-focus-state/)
:focus-visible,
button:focus-visible,
.focus-visible,
.wwt-tracked-content:focus-visible .tracked-places,
.v-selection-control--focus-visible .v-selection-control__input {
  outline: 9px double white !important;
  box-shadow: 0 0 0 6px black !important;
  border-radius: 0.125rem;
}

.wwt-tracked-content:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}

.video-wrapper {
  display: flex;
  padding: 10px;
  height: 100%;
  max-width: 100%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  text-align: center;
  z-index: 1000;
  // border: 1px solid white;
}

video,
#info-video {
  margin: auto;
  height: 90%;
  // width: fit-content;
  max-width: 95%;
  object-fit: contain;
}

#video-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 100%;
  overflow: hidden;
  padding: 0px;
  z-index: 1000;
}

.info-sheet {
  .v-overlay__content {
    align-self: flex-end;
    padding: 0;
    margin: 0 !important;
    max-width: 100% !important;
    height: var(--info-sheet-height) !important;
    width: var(--info-sheet-width) !important;
  }

  &.info-sheet-right .v-overlay__content {
    position: absolute;
    top: 0;
    right: 0;
    max-height: 100%;
    & .v-card,
    & .v-card .v-window {
      height: 100%;
    }

    & .cds-info-sheet-tab h3 {
      font-size: 10pt;
    }
  }

  // the old tabs used the browser's default h3 size when the sheet is at the bottom
  &.info-sheet-bottom .v-overlay__content .cds-info-sheet-tab h3 {
    font-size: 1.17em;
  }

  .cds-info-sheet-tabs {
    --v-tabs-height: 32px;
  }

  .v-overlay__content .cds-info-sheet .cds-info-sheet-tab.v-btn.v-tab.v-tab.v-tab--selected {
    background-color: transparent;
  }

  div.background-header-image {
    width: 100%;
    height: 100px;
    background-image: url("@/assets/Roman_Still_2.jpg");
    background-size: cover;
    background-position: center;
    position: relative;
    margin-bottom: 2em;
  }

  div.background-roman-image {
    width: 80%;
    aspect-ratio: 1 / 1;
    background-image: url("@/assets/Nancy_Grace_Roman_orig.jpg");
    background-size: cover;
    background-position: center;
    position: relative;
    margin-bottom: 2em;
  }

  cite {
    color: rgb(var(--v-theme-color-tone-2));
    font-size: 0.9em;
  }

  .tab-page {
    p {
      margin-block: 0.5em;
    }

    a {
      color: var(--color-color-tone-1);
    }

    h4 {
      font-size: 1.2em;
    }

    h5 {
      font-size: 1em;
      font-weight: bold;
      margin-top: 1em;
    }

    li {
      margin-block: 0.5em;
    }
  }

  .v-overlay__content .cds-info-sheet .tab-page .bullet-icon {
    color: var(--accent-color-2);
    width: 1.6em;
    padding-right: 0.5em;
  }

  .close-icon {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 15;

    &:hover {
      cursor: pointer;
    }

    &:focus {
      color: white;
      border: 2px solid white;
    }
  }
  
   .scrollable {
    overflow-y: auto;
  }

  .v-overlay__content .cds-info-sheet {
    // padding-bottom: 2px !important;

    .tab-page {
      font-size: ~"max(14px, calc(0.7em + 0.3vw))";
      letter-spacing: 0.0178571429em; // from vuetify's .v-card-text
      padding: 1em;

      a {
        text-decoration-style: solid;
      }

      .end-spacer {
        height: 25px;
      }
    }
  }

  .v-overlay__content .cds-info-sheet #close-text-icon {
    position: absolute;
    top: calc(1.25 * 0.25em);
    right: calc(1.25 * (3em - 0.6875em) / 3); // font-awesome-icons have width 0.6875em
    color: white;
  }

  // This prevents the tabs from having some extra space to the left when the screen is small
  // (around 400px or less)
  .v-tabs:not(.v-tabs--vertical).v-tabs--right
    > .v-slide-group--is-overflowing.v-tabs-bar--is-mobile:not(.v-slide-group--has-affixes)
    .v-slide-group__next,
  .v-tabs:not(.v-tabs--vertical):not(.v-tabs--right)
    > .v-slide-group--is-overflowing.v-tabs-bar--is-mobile:not(.v-slide-group--has-affixes)
    .v-slide-group__prev {
    display: none;
  }
}

.place-info {
  position: absolute;
  padding: 10px;
  top: 10px;
  right: 10px;
  max-width: 30%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.place-info.place-info-tall {
  max-width: 60%;
  top: 20px;
}

// make sure we get the scrollbar for the folder view
.fv-root {
  // account for button and padding
  max-height: calc(var(--app-content-height) - 2rem - 2rem);
}

.tracked-element {
  pointer-events: auto;
  transition: scale 0.2s ease-in-out;
}

.tracked-element:hover {
  scale: 1.2;
  z-index: 10;
}

.tracked-places {
  width: max-content;
  font-size: 0.8em;
  padding: 0.25em 0.5em;
  color: white;
  background-color: rgba(0, 0, 0, 0.51);
  border: 0.5px solid rgb(var(--v-theme-color-tone-3));
  backdrop-filter: blur(5px);
  border-radius: 5px;
  // transform: translate(-50%, -50%); // center on the point
  transform: translateY(-50%) translateX(1.5em);
  position: absolute;
}

.tracked-places.top-level-place {
  font-size: 1em;
  padding: 0.5em 1em;
  color: rgb(var(--v-theme-color-tone-1));
  transform: translate(-50%, -100%);
}

.tracked-places.star {
  transform: translateY(-50%) translateX(0.5em);
}

// .tracked-places:not(.star):before {
//   position: absolute;
//   content:'';
//   box-shadow: 0px 0px 0px 2px black, 0px 0px 0px 4px white;
//   width: 0.5em;
//   height: 0px;
//   border-radius: 50%;
//   top: 50%;
//   left: -1em;
//   transform: translateY(-50%) translateX(-50%);
// }

#options {
  background: black;
  border: 1px solid rgb(var(--v-theme-secondary));
  border-radius: 0.75em;
  pointer-events: auto;

  .icon-wrapper {
    border: none;
  }

  #options-top-row {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
  }

  #options-content {
    padding: 5px;
  }

  input[type="checkbox"] {
    color: rgb(var(--v-theme-color-tone-1));
  }
}

.fv-header {
  font-size: 11pt;
  font-weight: bold;
  min-width: 96px;

  svg {
    padding: 0px 5px;
    cursor: pointer;
    float: right;
  }
}

.infobox {
  position: fixed;
  left: 5px;
  bottom: 30px;
  max-width: 50%;
  max-height: 50dvh;
  overflow-y: scroll;
  scrollbar-color: rgb(var(--v-theme-color-tone-1)) transparent;
}

.infobox.small-size {
  overflow-y: visible;
}
#app details.expansion-panel[open] > summary > strong {
  font-size: 1.2em;
}

@media (max-width: 644px) {
  .infobox.small-size.with-scalebar {
    bottom: 70px;
    left: 25%;
    transform: translateX(-50%);
  }
}

.perma-credit {
  position: fixed;
  bottom: 0;
  left: 0;
  padding: 5px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  text-align: center;
  font-size: 0.9em;
}

#center-buttons {
  min-width: 2rem;
}
.goto-other-image {
  pointer-events: auto;
  cursor: pointer;
  padding: 5px 10px;
  font-size: min(16px, 5vw);
  border-radius: 10px;
  user-select: none;

  @media only screen and (max-width: 600px) {
    font-size: 11pt;
  }
}

@media (max-width: 960px) {
  .goto-other-image {
    font-size: min(16px, 4vw);
    padding: 5px 5px;
  }
}

#app details.expansion-panel {
  border-radius: 0.5em;
}
#app .fv-root.folder-view {
  border-radius: 0.5em;
  padding: calc(0.75em / 2);

  .item-name {
    font-size: 0.9em;
    line-height: 1.1;
  }
}

.infobox-content {
  p {
    margin-bottom: 1em;
  }
}

a {
  color: rgb(var(--color-color-tone-1));
  text-decoration: underline;
  font-weight: regular;
}

a:visited {
  color: rgb(var(--color-color-tone-1));
}

h4 {
  color: var(--roman-gray-1);
  font-weight: bold;
}

.scalebar {
  display: inline-block;
  width: fit-content;
  border-radius: 5px;
}

.opacity-slider {
  background-color: rgba(33, 33, 33, 0.7);
  padding-inline: 0.5em;
  border-radius: 5px;
}

#center-buttons {
  width: 50%;
}

.v-slider {
  width: 100% !important;
  pointer-events: auto;
}

#coming-soon {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(75vw, 75vh);
  aspect-ratio: 1 / 1;
  transform: translate(-50%, -50%);
  background-color: rgb(var(--v-theme-color-tone-4));

  font-size: min(3vw, 3vh);
  padding: 1em;

  border: 1em solid rgb(var(--v-theme-color-tone-2));
  border-radius: 1em;
  color: rgb(var(--v-theme-color-tone-gray-4));

  .coming-soon-text {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  h1 {
    margin-top: 0.5em;
    font-size: 3em;
    line-height: 1.2;
  }

  p {
    margin-block: 0.75em;
  }

  #close-coming-soon {
    float: right;
    font-size: 1.5em;
    color: rgb(var(--v-theme-secondary));
  }
}

.rating-root {
  position: absolute !important;
  right: 5px;
  bottom: 0;
  padding: 5px;
  width: fit-content !important;
  // left: 50%;
  // transform: translateX(-50%);
  gap: 0 !important;
  border: solid 1px #efefef !important;
  border-radius: 10px !important;
  background-color: #222222 !important;
  opacity: 0.95 !important;
  z-index: 20000;

  .rating-title {
    color: #efefef;
    font-size: var(--default-font-size);
  }

  .rating-icon-row {
    padding: 0px;

    .svg-inline--fa {
      height: 30px;
    }
  }

  .comments-box {
    width: 100%;
    margin-top: 20px;
  }

  .v-card-text {
    padding-bottom: 0;
  }

  .v-card-actions {
    padding: 0;
  }

  #user-experience-footer {
    margin: auto;
    display: flex;
    flex-direction: row;
    gap: 5px;
  }
}

/* floats the tour at the bottom left, above the image credit */
#tour-location.tour-floating {
  position: fixed;
  left: 1rem;
  bottom: 2.5rem;
  display: flex;
  flex-direction: column;
  z-index: 1000;

  .tour-text {
    flex: 0 1 auto;
    width: var(--tour-width);
    max-width: calc(100vw - 2rem);
    min-height: 0;
    max-height: 50vh;
  }
}

/* docks the tour in the info sheet's place */
#tour-location.tour-docked {
  position: fixed;
  right: 0;
  bottom: 0;
  z-index: 1000;

  &.tour-docked-right {
    width: var(--tour-width);
    height: 100%;
  }

  &.tour-docked-bottom {
    width: 100%;
    height: var(--tour-height);
  }

  .tour-text {
    height: 100%;
    margin: 0;
  }
}

/* clear the floating tour, which is --tour-width wide at left: 1rem */
.v-overlay.gesture-preview-overlay.beside-floating-tour {
  padding-left: calc(var(--tour-width) + 2rem);
}
</style>
