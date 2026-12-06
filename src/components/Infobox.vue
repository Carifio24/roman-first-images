<template>
  <div class="infobox">
    <v-overlay
      v-if="small"
      absolute
      opacity="0.6"
      class="infobox-overlay"
      scrim="#00000030"
    >
      <template #activator="{ props: activatorProps }">
        <strong
          v-bind="activatorProps"
          class="infobox-mobile infobox-activator"
        >
          {{ name }}
        </strong>
      </template>
      <template #default>
        <article
          class="infobox-mobile infobox-content"
          v-html="description"
        ></article>
      </template>
    </v-overlay>
    <expansion-wrapper
      v-else-if="item != null"
      class="infobox-content"
      :normally-open="false"
      :title="name"
    >
      <template #content>
        <div v-html="description"></div>
      </template>
    </expansion-wrapper>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { ObjectOfInterest } from "../tour/tourActions";
import { Place } from "@wwtelescope/engine";
import { simpleMarkdownParse } from "@cosmicds/vue-toolkit";

interface Props {
  item: Place | ObjectOfInterest | null;
  showReadMore?: boolean;
  small?: boolean;
}


const props = withDefaults(defineProps<Props>(), {
  showReadMore: true,
  small: false,
});

const name = computed(() => props.item instanceof Place ? props.item.get_name() : props.item?.name);
const description = computed(() => props.item instanceof Place
  ? props.item.htmlDescription
  : props.item?.description.split(/\n\s*\n/).map((paragraph) => `<p>${simpleMarkdownParse(paragraph)}</p>`).join(""));
</script>

<style scoped lang="less">
.infobox-overlay {
  align-items: center;
  justify-content: center;
  transition:
    width 0.5s,
    height 0.5s;
}

.infobox-activator {
  pointer-events: auto;
  user-select: none;
  text-wrap: nowrap;
}

.infobox-mobile {
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 5px;
  padding: 5px;
}

.infobox-content {
  pointer-events: auto;
  overflow-y: auto;
}

.infobox-mobile.infobox-content {
  margin: auto;
  max-width: 75%;
  max-height: 75vh;
}
</style>
