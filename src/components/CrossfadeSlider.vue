<template>
  <div class="step-control">
    <div class="opacity-slider-row">
      <!-- the left button shows the min label, or the max label when reversed; the Roman look follows Roman's label.
           The left and right slots replace the end buttons (the main slider puts image pickers there) -->
      <slot name="left">
        <button
          :class="['opacity-slider-label', { 'opacity-slider-label--roman': romanEnd === (reverse ? 'max' : 'min') }]"
          @click="opacity = reverse ? 1 : 0"
        >
          {{ reverse ? maxLabel : minLabel }}
        </button>
      </slot>
      <v-slider
        v-model="opacity"
        :min="0"
        :max="1"
        :step="0.01"
        :reverse="reverse"
        :color="disabled ? 'grey' : color"
        :disabled="disabled"
        density="compact"
        hide-details
      />
      <slot name="right">
        <button
          :class="['opacity-slider-label', { 'opacity-slider-label--roman': romanEnd === (reverse ? 'min' : 'max') }]"
          @click="opacity = reverse ? 0 : 1"
        >
          {{ reverse ? minLabel : maxLabel }}
        </button>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const opacity = defineModel<number>({ required: true });

withDefaults(defineProps<{
  /** the end buttons' labels; unused where the left and right slots replace the buttons */
  minLabel?: string;
  maxLabel?: string;
  /** the slider's color: a theme color name or any CSS color */
  color?: string;
  /** which end's button is Roman; it gets the Roman look so it stands out wherever it is */
  romanEnd?: "min" | "max";
  /** run max to min, left to right: the max label sits on the left */
  reverse?: boolean;
  /** greyed out and can't be moved (the end buttons or slots stay usable) */
  disabled?: boolean;
}>(), {
  disabled: false,
  minLabel: "",
  maxLabel: "",
  color: "grey",
  romanEnd: undefined,
  reverse: false,
});
</script>

<style scoped lang="less">
.step-control {
  flex: 1 0 auto;
  border: none;
  background: none;
  display: flex;
  justify-content: center;
}

.opacity-slider-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  flex-grow: 1;
  max-width: 450px;
  pointer-events: auto;
}

.opacity-slider-label {
  font-weight: bold;
  font-size: 0.8em;
  text-align: center;
  // otherwise "All-Sky" breaks at the hyphen when the row is tight
  white-space: nowrap;
  color: white;
  background: rgb(51, 51, 51);
  border: 1px solid #bbb;
  border-radius: 10px;
  padding: 0.25rem 0.35rem;
  pointer-events: auto;

  &:hover {
    cursor: pointer;
  }
}

// Roman's own look, the same at either end, so the eye finds it when it changes sides
.opacity-slider-label--roman {
  color: rgb(var(--v-theme-roman-light-cyan));
  background: rgb(var(--v-theme-roman-dark-navy));
  border-color: rgb(var(--v-theme-roman-light-cyan));
}
</style>
