<template>
  <div
    class="imageset-preview"
    role="img"
    :aria-label="place.get_name()"
    :style="{ backgroundImage: `url(${place.get_thumbnailUrl() ?? ''})` }"
  ></div>
</template>

<script setup lang="ts">
import type { Place } from "@wwtelescope/engine";

defineProps<{
  place: Place;
}>();
</script>

<style scoped>
.imageset-preview {
  background-size: cover;
  background-position: center;
}
</style>
