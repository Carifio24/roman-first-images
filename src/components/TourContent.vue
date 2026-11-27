<template>
  <!-- slot content (e.g. a selected object of interest) replaces the step's content -->
  <slot>
    <div class="selected-info-tour">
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
    <div v-if="step.id === 'explore'">
      <v-btn
        v-for="(comparison, i) in step.comparisons"
        :key="i"
        density="compact"
        @click="showComparison(comparison, true)"
      >
        {{ comparisons[comparison]?.shortName }}
      </v-btn>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div
        v-if="comparisonDescription"
        class="comparison-description"
        v-html="comparisonDescription"
      ></div>
    </div>
    <tour-choices
      v-if="step.final"
      @action="(action: string) => $emit('action', action)"
    />
  </slot>
</template>

<script setup lang="ts">
import { simpleMarkdownParse } from "@cosmicds/vue-toolkit";
import type { TourSetup } from "../types";
import { showComparison } from "../tour/tourActions";
import type { Comparison, ComparisonKey } from "../disembargo";

defineProps<{
  step: TourSetup;
  comparisons: Partial<Record<ComparisonKey, Comparison>>;
  /** the shown comparison's description, when it's one of this step's */
  comparisonDescription?: string;
}>();

defineEmits<{
  action: [stepId: string];
}>();

</script>
