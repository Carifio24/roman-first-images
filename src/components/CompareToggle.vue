<template>
  <!-- which image to show: Roman, or one comparison over it, switched in place (the slider then compares the two);
       the one showing is filled in. Used on an object's card and on a tour step that offers comparisons -->
  <div
    class="compare-toggle"
    role="group"
    aria-label="Image to show"
  >
    <v-btn
      v-for="option in options"
      :key="option.key ?? 'roman'"
      variant="outlined"
      rounded="pill"
      :class="{ 'compare-toggle-active': option.key === shownComparison }"
      :aria-pressed="option.key === shownComparison"
      @click="showComparison(option.key, true)"
    >
      {{ option.label }}
    </v-btn>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { comparisons, type ComparisonKey } from "../disembargo";
import { shownComparison, showComparison } from "../tour/tourActions";

const props = defineProps<{
  /** the comparisons to offer, after Roman */
  keys: ComparisonKey[];
}>();

const options = computed(() => [
  { key: null, label: "Roman" },
  ...props.keys.map((key) => ({ key, label: comparisons[key]?.shortName ?? key })),
]);
</script>

<style scoped lang="less">
// Buttons in Back/Next's style (TourSheet's scoped styles don't reach these, so the size is repeated here), the
// image showing filled in. More than fit (an object with many comparisons, on a phone) scroll sideways rather than
// wrapping onto a second row, which would make the card taller; the auto margins centre them when they fit and let
// them start at the left edge when not.
.compare-toggle {
  flex: none;
  display: flex;
  gap: 8px;
  // 6px rather than 8 so the explore step's 3 lines and the toggle fit a tour card's text area (RomanFirstLook's drawerHeight)
  margin-top: 6px;
  overflow-x: auto;
  scrollbar-width: thin;

  > :first-child {
    margin-left: auto;
  }

  > :last-child {
    margin-right: auto;
  }

  .v-btn {
    --v-btn-height: 28px;
    flex: none;
    min-width: 50px;
    padding: 0 12px;
    font-size: 0.75rem;
    border-color: rgb(var(--v-theme-secondary));
    background-color: rgb(var(--v-theme-background-darker-navy));
    color: rgb(var(--v-theme-roman-light-cyan));
  }

  .v-btn.compare-toggle-active {
    background-color: rgb(var(--v-theme-secondary));
    color: rgb(var(--v-theme-background-darker-navy));
  }
}
</style>
