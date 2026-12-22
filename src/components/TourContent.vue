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
        <span v-html="withIcons(withLabels(simpleMarkdownParse(paragraph)))" />
      </p>
    </div>
  </slot>
</template>

<script setup lang="ts">
import { simpleMarkdownParse } from "@cosmicds/vue-toolkit";
import { icon, type IconName } from "@fortawesome/fontawesome-svg-core";
import type { TourSetup } from "../types";
import { useAppLayout } from "../composables/useAppLayout";

defineProps<{
  step: TourSetup;
}>();

defineEmits<{
  action: [stepId: string];
}>();

const { romanOutlineLabel } = useAppLayout();

// "{roman-outline}" in a step's text becomes the controls' Roman checkbox's label, which differs by layout
// (romanOutlineLabel), so the step names the box the visitor actually sees
function withLabels(html: string) {
  return html.replace(/\{roman-outline\}/g, romanOutlineLabel.value);
}

// "{icon:lightbulb}" in a step's text becomes that Font Awesome icon (solid, and registered in main.ts), inline and
// sized to the text. After the markdown, so the SVG isn't escaped. A name that isn't registered stays as written,
// which shows it up on the card.
function withIcons(html: string) {
  return html.replace(/\{icon:([a-z0-9-]+)\}/g, (token, name: string) =>
    icon({ prefix: "fas", iconName: name as IconName })?.html[0] ?? token,
  );
}
</script>
