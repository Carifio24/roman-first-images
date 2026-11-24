<template>
  <div class="tour-choices">
    <button
      class="tour-choice"
      @click="emit('action', 'tell-me-more')"
    >
      Tell me more about this image
    </button>
    <button
      class="tour-choice"
      @click="emit('action', 'show-another')"
    >
      Show me another Roman image!
    </button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  action: [action: string];
}>();
</script>

<style scoped lang="less">
.tour-choices {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 1rem;
  margin-top: 0.5rem;
}

.tour-choice {
  flex: 1 1 0;
  max-width: 12rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: bold;
  background-color: rgb(var(--v-theme-secondary));
  color: rgb(var(--v-theme-on-secondary));

  &:hover {
    filter: brightness(1.1);
  }

  &:focus-visible {
    outline: 2px solid rgb(var(--v-theme-on-secondary));
    outline-offset: 2px;
  }
}
</style>
