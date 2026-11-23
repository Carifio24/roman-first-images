<template>
  <div class="step-control">
    <div class="opacity-slider-row">
      <button
        class="opacity-slider-label"
        @click="opacity = 0"
      >
        {{ minLabel }}
      </button>
      <v-slider
        v-model="opacity"
        :min="0"
        :max="1"
        :step="0.01"
        color="grey"
        density="compact"
        hide-details
      />
      <button
        class="opacity-slider-label"
        @click="opacity = 1"
      >
        {{ maxLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const opacity = defineModel<number>({ required: true });

defineProps<{
  minLabel: string;
  maxLabel: string;
}>();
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
  font-size: 0.9em;
  text-align: center;
  color: white;
  background: rgb(var(--v-theme-background));
  border: 1px solid var(--accent-color);
  border-radius: 10px;
  padding: 0.25rem 0.5rem;
  pointer-events: auto;

  &:hover {
    cursor: pointer;
  }
}
</style>
