<template>
  <slot
    :ra-rad="raRad"
    :dec-rad="decRad"
    :zoom-deg="zoomDeg"
  >
    <div
      class="coordinates info-box"
      :style="cssVars"
    >
      <div class="coordinates-content">
        <span class="coordinate-item"><span>RA:</span> <span>{{ raDisplay }}</span></span>
        <span class="coordinate-item"><span>Dec:</span> <span>{{ decDisplay }}</span></span>
        <span
          v-if="showFov"
          class="coordinate-item"
        ><span>FOV:</span> <span>{{ fovDisplay }}</span></span>
      </div>
    </div>
  </slot>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { fmtHours, fmtDegLat, R2D } from "@wwtelescope/astro";
import { engineStore } from "@wwtelescope/engine-pinia";

interface Props {
  decimalCoordinates?: boolean;
  showFov?: boolean;
  orientation?: "row" | "column",
}

const props = withDefaults(defineProps<Props>(), {
  decimalCoordinates: false,
  showFov: false,
  orientation: "row",
});

const cssVars = computed(() => ({
  "--orientation": props.orientation,
}));

const store = engineStore();
const { raRad, decRad, zoomDeg } = storeToRefs(store);

const raDisplay = computed(() => {
  return props.decimalCoordinates
    ? (raRad.value * R2D).toFixed(6)
    : fmtHours(raRad.value, "h", "m", 0, "s");
});
const decDisplay = computed(() => {
  return props.decimalCoordinates
    ? (decRad.value * R2D).toFixed(6)
    : fmtDegLat(decRad.value);
});

const fovDisplay = computed(() => {
  const fovDeg = zoomDeg.value / 6;
  if (fovDeg >= 1) {
    return `${fovDeg.toFixed(2)}°`;
  }
  const fovArcmin = fovDeg * 60;
  if (fovArcmin >= 1) {
    return `${fovArcmin.toFixed(1)}'`;
  }
  return `${(fovArcmin * 60).toFixed(1)}"`;
});
</script>

<style scoped lang="less">
.coordinates {
  .coordinates-content {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1rem;
    row-gap: 0.25rem;
    font-family: monospace;
    justify-content: center;
    flex-direction: var(--orientation);
  }

  // Each item's name at its left and its value at its right. Stacked (a column, or a row that wraps), each fills the
  // line, so the names line up on the left and the values on the right; side by side in one row there's no room
  // to spare, so they read as before
  .coordinate-item {
    white-space: nowrap;
    flex-grow: 1;
    display: flex;
    justify-content: space-between;
    gap: 1ch;
  }
}
</style>
