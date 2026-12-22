import { computed } from "vue";
import { useDisplay } from "vuetify";
import { supportsTouchscreen } from "@cosmicds/vue-toolkit";

let layout: ReturnType<typeof createAppLayout> | null = null;

function createAppLayout() {
  /* Properties related to device/screen characteristics */
  const { xs, smAndDown, width: viewportWidth, height: viewportHeight } = useDisplay();
  const isVertical = computed(() => viewportHeight.value > viewportWidth.value);
  const smallSize = computed(() => smAndDown.value);
  const isLandscape = computed(() => viewportWidth.value > viewportHeight.value * 1.25);
  // show side panel if clearly landscape, or a large screen must be just not portrait (it can be barely landscape).
  // if we're even close to vertical on a small screen, push up instead of from the side.
  const sidePanel = computed(() => isLandscape.value || (!smallSize.value && !isVertical.value));
  // a phone. Not `smallSize`, which reaches to 960.
  const isMobile = computed(() => xs.value);
  const touchscreen = supportsTouchscreen();

  const isiOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  // The controls' Roman field-of-view checkbox. Large screens show it under its "Camera Outlines" heading, so just
  // "Roman"; the phone and tablet overlay hides the headings, so there it says what it is. The tour text
  // ({roman-outline}) and the user guide name it the same way
  const romanOutlineLabel = computed(() => (sidePanel.value ? "Roman" : "Roman Outline"));

  return {
    viewportWidth,
    viewportHeight,
    smallSize,
    isLandscape,
    sidePanel,
    isMobile,
    isiOS,
    touchscreen,
    romanOutlineLabel,
  };
}

// `useDisplay` injects, so the first call has to come from a component setup.
export function useAppLayout() {
  if (!layout) {
    layout = createAppLayout();
  }
  return layout;
}
