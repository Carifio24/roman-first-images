<template>
  <!-- one row: an icon, the slider and its value, for each -->
  <div class="brightness-contrast">
    <div
      v-if="showBrightness"
      class="bc-control"
    >
      <v-icon
        class="bc-icon"
        icon="mdi-brightness-6"
        size="small"
        title="Brightness"
        aria-hidden="true"
      />
      <v-slider
        v-model="brightness"
        aria-label="Brightness"
        :min="0.5"
        :max="2"
        :step="0.1"
        :color="color"
        :thumb-size="12"
        :track-size="2"
        density="compact"
        hide-details
      />
      <span class="bc-value">{{ brightness.toFixed(1) }}</span>
    </div>
    <div
      v-if="showContrast"
      class="bc-control"
    >
      <v-icon
        class="bc-icon"
        icon="mdi-contrast-box"
        size="small"
        title="Contrast"
        aria-hidden="true"
      />
      <v-slider
        v-model="contrast"
        aria-label="Contrast"
        :min="0.5"
        :max="1.5"
        :step="0.1"
        :color="color"
        :thumb-size="12"
        :track-size="2"
        density="compact"
        hide-details
      />
      <span class="bc-value">{{ contrast.toFixed(1) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface BrightnessContrastProps {
  showBrightness?: boolean;
  showContrast?: boolean;
  /** the sliders' color. (Their Reset button is the parent's, beside its checkbox) */
  color?: string;
}

withDefaults(defineProps<BrightnessContrastProps>(), {
  showBrightness: true,
  showContrast: true,
  color: undefined,
});

// 1.0 is the image as it is. Steps of 0.1, so the value shown is the value
const brightness = defineModel<number>("brightness", { default: 1 });
const contrast = defineModel<number>("contrast", { default: 1 });
</script>

<style scoped>
/* In its container's font size. A grid, so each icon, slider and value has its own column; the value columns fit
   "2.0". The sliders are at least 4em long, which makes a box sized to its checkboxes (the floating controls) widen
   as they open, rather than squeezing them to a few pixels of track */
.brightness-contrast {
  display: grid;
  grid-template-columns: auto minmax(4em, 1fr) 3ch auto minmax(4em, 1fr) 3ch;
  align-items: center;
  column-gap: 6px;
  padding: 0 4px;
  font-size: inherit;
  /* Each thumb's invisible 42px touch target (Vuetify's ::after) reaches ~9px past its row, which would otherwise
     give the controls a few pixels of scroll; the visible halo fits in the row, so this trims nothing that shows */
  overflow-y: clip;
}

.bc-control {
  display: contents;
}

.bc-icon {
  opacity: 0.8;
}

/* a wider gap before the second icon than within each control, so each value reads as its own slider's rather than
   as a label for the next icon */
.bc-control + .bc-control > .bc-icon {
  margin-inline-start: 1em;
}

.bc-value {
  text-align: end;
  font-variant-numeric: tabular-nums;
  opacity: 0.8;
}

/* Vuetify gives a slider a 32px row even at compact density; 24px fits the 12px thumb */
.brightness-contrast :deep(.v-slider.v-input--horizontal) {
  margin-inline: 0;
}

.brightness-contrast :deep(.v-slider.v-input--horizontal .v-input__control) {
  min-height: 24px;
}
</style>
