<template>
  <v-container class="pa-0">
    <h1>{{ title }}</h1>
    <div
      v-if="showAlternate"
    >
      <!-- off: the color image, on: the grism image. The left text is a <label> for the switch so clicking it toggles
           too, as the right one (the switch's own label) does -->
      <v-switch
        id="grism-switch"
        v-model="alternate"
        class="grism-switch"
        label="Grism image"
        hide-details
      >
        <template #prepend>
          <label for="grism-switch">Color image</label>
        </template>
      </v-switch>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div
        v-if="alternate && alternateText"
        class="tell-me-more-description"
        v-html="alternateText"
      ></div>
    </div>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div
      v-if="place?.htmlDescription && !alternate"
      class="tell-me-more-description"
      v-html="place.htmlDescription"
    ></div>
    <v-spacer class="end-spacer"></v-spacer>
  </v-container>
</template>

<script setup lang="ts">
import type { Place } from "@wwtelescope/engine";

const props = withDefaults(defineProps<{
  title: string;
  /** the tour's main place; its wtml description is the text here */
  place?: Place;
  showAlternate?: boolean;
  alternateText?: string;
}>(), {
  showAlternate: false,
});

const alternate = defineModel<boolean>("alternate", { default: false });
</script>

<style scoped lang="less">
// both of the grism switch's labels, in the app's label style (as the bar's button labels and the controls' headings):
// capitals, spaced, in the secondary blue. Vuetify dims its own label (medium-emphasis opacity), so that's undone
// to keep the two sides alike
.grism-switch :deep(.v-label),
.grism-switch :deep(.v-input__prepend label) {
  font-size: 0.875em;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgb(var(--v-theme-secondary));
  opacity: 1;
  cursor: pointer;
}

.tell-me-more-comparisons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-block: 1rem;
}

.comparison-preview {
  width: 3rem;
  height: 2rem;
  margin-right: 0.5rem;
  border-radius: 3px;
  flex: none;
}
</style>
