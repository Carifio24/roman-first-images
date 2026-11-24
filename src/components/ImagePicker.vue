<template>
  <div class="image-picker">
    <button
      v-for="(label, index) in labels"
      :key="index"
      class="image-picker-button"
      :class="`grid-area-${index+1}`"
      @click="emit('select', index)"
    >
      {{ label }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  labels: string[];
}>();

const emit = defineEmits<{
  select: [index: number];
}>();
</script>

<style lang="css" scoped>

.image-picker {
display: grid;
grid-template-columns: repeat(4, 1fr);
grid-template-rows: repeat(2, 1fr);
grid-column-gap: 0px;
grid-row-gap: 0px;
}

/** can't use less when using "/" for grid spec. less interprets it as math */
.grid-area-1 { grid-area: 1 / 1 / 3 / 2; }
.grid-area-2 { grid-area: 1 / 2 / 2 / 3; }
.grid-area-3 { grid-area: 2 / 2 / 3 / 3; }
.grid-area-4 { grid-area: 1 / 3 / 2 / 4; }
.grid-area-5 { grid-area: 2 / 3 / 3 / 4; }
.grid-area-6 { grid-area: 1 / 4 / 3 / 5; }

button {
  display: block;
}

.grid-area-1 {
  background-color: rgb(var(--v-theme-color-tone-gray-2));
}

.grid-area-2 {
  background-color: rgb(var(--v-theme-color-tone-5));
}

.grid-area-3 {
  background-color: rgb(var(--v-theme-color-tone-2));
}

.grid-area-4 {
  background-color: rgb(var(--v-theme-color-tone-3));
}

.grid-area-5 {
  background-color: rgb(var(--v-theme-color-tone-4));
}

.grid-area-6 {
  background-color: rgb(var(--v-theme-color-tone-gray-2));
}
</style>