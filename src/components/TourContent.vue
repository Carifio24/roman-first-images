<template>
  <!-- slot content (e.g. a selected object of interest) replaces the step's content -->
  <slot>
    <div class="tour-step-card">
      <h3>
        {{ step.title }}
      </h3>
      <p
        v-for="(paragraph, i) in step.text"
        :key="i"
      >
        <!-- eslint-disable-next-line vue/no-v-html -->
        <span v-html="simpleMarkdownParse(paragraph)" />
      </p>
    </div>
    <!-- the explore step's comparisons, switched in place over Roman, with the step's text still up -->
    <compare-toggle
      v-if="step.id === 'explore' && step.comparisons?.length"
      :keys="step.comparisons"
    />
    <tour-choices
      v-if="step.final"
      @action="(action: string) => $emit('action', action)"
    />
  </slot>
</template>

<script setup lang="ts">
import { simpleMarkdownParse } from "@cosmicds/vue-toolkit";
import type { TourSetup } from "../types";

defineProps<{
  step: TourSetup;
}>();

defineEmits<{
  action: [stepId: string];
}>();

</script>
