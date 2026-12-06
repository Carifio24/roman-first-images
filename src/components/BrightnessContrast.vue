<template>
  <div class="brightness-contrast-sliders">
    <slot v-if="showBrightness" name="brightness">
      <div>
        Brightness
        <v-slider
          v-model="brightness"
          aria-label="Brightness"
          type="number"
          min="0"
          max="2"
          step="0.01"
          hide-details
        >
          <template #append>
            <v-text-field
              v-model="brightness"
              aria-label="Brightness value"
              style="width: fit-content; max-width: 7ch"
              density="compact"
              type="number"
              variant="outlined"
              hide-details
            />
          </template>
        </v-slider>
      </div>
    </slot>
    <slot v-if="showContrast" name="contrast">
      <div>
        Contrast
        <v-slider
          v-model="contrast"
          aria-label="Contrast"
          type="number"
          min="0.0"
          max="1.5"
          step="0.01"
          hide-details
        >
          <template #append>
            <v-text-field
              v-model="contrast"
              aria-label="Contrast value"
              style="width: fit-content; max-width: 7ch"
              density="compact"
              type="number"
              variant="outlined"
              hide-details
            />
          </template>
        </v-slider>
      </div>
    </slot>
  </div>
</template>

<script setup lang="ts">

interface BrightnessContrastProps {
  element: string; // the element to apply the brightness/contrast to
  initialBrightness?: number;
  initialContrast?: number;
  showBrightness?: boolean;
  showContrast?: boolean;
}

const props = withDefaults(defineProps<BrightnessContrastProps>(), {
  showBrightness: true,
  showContrast: true,
});

const brightness = defineModel<number>("brightness");
const contrast = defineModel<number>("contrast");


</script>

<style scoped>
.brightness-contrast-sliders {
  width: 300px;
}
fieldset > legend {
  padding: 0 0.5rem;
}

.filter-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
</style>
