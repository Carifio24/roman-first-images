<template>
  <div
    :style="cssVars"
    :class="[
      'tour-sheet', 
      'tour-text', 
      'selected-info', 
      smallSize ? 'selected-info-tall' : '', 
      'info-box', 
      collapsed ? 'tour-sheet-collapsed' : ''
    ]"
  >
    <button
      v-if="collapsible"
      v-touch="headerSwipe"
      type="button"
      :class="['tour-sheet-header', { 'tour-sheet-header-open': !collapsed }]"
      :aria-expanded="!collapsed"
      :aria-label="collapsed ? headerText : 'Collapse'"
      @click="emit('update:collapsed', !collapsed)"
    >
      <span v-if="collapsed">{{ headerText }}</span>
      <v-icon
        class="tour-sheet-chevron"
        :icon="collapsed ? 'mdi-chevron-up' : 'mdi-chevron-down'"
      />
    </button>
    <!-- outside .selected-info-scroll so it stays in the corner rather than
         scrolling away with the step's text -->
    <v-icon
      v-if="showClose && !collapsible"
      class="tour-sheet-close"
      icon="mdi-close"
      tabindex="0"
      @click="emit('close')"
      @keyup.enter="emit('close')"
    />
    <!-- fill either slot to replace the step's own content, so callers can put
     something else in this box without passing it all in as props -->
    <div
      class="selected-info-scroll"
      :inert="collapsed"
    >
      <slot :step="stepContent">
        <div
          v-if="stepContent"
          class="selected-info-tour"
        >
          <h3 v-if="stepContent.title">
            {{ stepContent.title }}
          </h3>
          <p
            v-for="(paragraph, i) in stepContent.text"
            :key="i"
          >
            <!-- eslint-disable-next-line vue/no-v-html -->
            <span v-html="simpleMarkdownParse(paragraph)" />
          </p>
        </div>
      </slot>
    </div>
    <template v-if="showControls">
      <slot 
        name="controls"
        :step="stepContent"
        :props="props"
      >
        <div
          class="tour-text-controls"
          :inert="collapsed"
        >
          <slot
            v-if="!hidePrevious"
            name="back"
            :button-props="backButtonProps"
          >
            <v-btn
              v-bind="backButtonProps"
              :class="{ 'tour-back-button-hidden': stepIndex === 0 && !showBackOnFirstStep }"
              :disabled="disablePrevious"
              @click="previous"
            >
              {{ backText }}
            </v-btn>
          </slot>

          <v-breadcrumbs
            v-if="showBreadcrumbs"
            class="tour-dots"
            :items="steps"
            divider=""
          >
            <template #item="{index}">
              <button
                :class="['tour-dot', { 'tour-dot-active': index === stepIndex }]"
                @click="() => goToStep(index)"
              >
                ⬤
              </button>
            </template>
          </v-breadcrumbs>
          <v-spacer v-else />
          <slot
            v-if="!hideNext"
            name="next"
            :button-props="nextButtonProps"
          >
            <v-btn
              v-if="stepIndex < steps.length - (showNextOnLastStep ? 0 : 1)"
              v-bind="nextButtonProps"
              :disabled="disableNext"
              @click="next"
            >
              {{ nextText }}
            </v-btn>
          </slot>
        </div>
      </slot>
    </template>
  </div>
</template>
<script lang="ts">
import type { BaseTourStepContent, TourSheetProps } from '@cosmicds/vue-toolkit';
import {  simpleMarkdownParse } from '@cosmicds/vue-toolkit';

export interface ModifiedProps<T extends BaseTourStepContent> extends TourSheetProps<T> {
  collapsed?: boolean;
  collapsible?: boolean;
  headerText?: string;
  /** hide the Back button, or whatever fills the back slot */
  hidePrevious?: boolean;
  /** hide the Next button, or whatever fills the next slot */
  hideNext?: boolean;
}

</script>
<script setup lang="ts" generic="T extends BaseTourStepContent">
import { computed } from 'vue';

const props = withDefaults(defineProps<ModifiedProps<T>>(), {
  smallSize: false,
  showBreadcrumbs: true,
  showNextOnLastStep: false,
  showBackOnFirstStep: false,
  nextText: 'Next',
  backText: 'Back',
  disableNext: false,
  disablePrevious: false,
  showClose: false,
  showControls: true,
  accentColor: "white",
  borderColor: "white",
  backgroundColor: "rgba(10, 5, 21, 0.7)",
  textColor: "white",
  fontSize: "1 rem",
  collapsed: false,
  collapsible: false,
  headerText: "Learn more",
  hidePrevious: false,
  hideNext: false,
});

const { stepIndex, stepContent, steps } = props.tour;

const cssVars = computed(() => ({
  "--accent-color": props.accentColor, 
  "--border-color": props.borderColor,
  "--background-color": props.backgroundColor,
  "--text-color": props.textColor,
  "--font-size": props.fontSize,
}));

// how Back and Next look; the back/next slots get these too, so a caller's buttons match
const backButtonProps = computed(() => ({
  class: { 'px-2': props.smallSize, 'mr-1': props.smallSize },
  variant: "flat" as const,
  density: props.smallSize ? "compact" as const : "default" as const,
  color: props.accentColor,
}));
const nextButtonProps = computed(() => ({
  ...backButtonProps.value,
  class: { 'px-2': props.smallSize, 'ml-1': props.smallSize },
}));

const emit = defineEmits<{
  (e: 'previous' | 'next' | 'leave' | 'close'): void;
  (e: 'step', index: number): void;
  (e: 'update:collapsed', collapsed: boolean): void;
}>();

const headerSwipe = {
  up: () => emit('update:collapsed', false),
  down: () => emit('update:collapsed', true),
};

function goToStep(index: number) {
  props.tour.goToStep(index);
  emit("step", index);
}

function next() {
  props.tour.next();
  emit("next");
}

function previous() {
  props.tour.previous();
  emit("previous");
}

</script>

<style scoped lang="less">

p {
  margin-top: 0.5rem;
}

.tour-text p {
  line-height: 1.3;
  margin-top: 0.5em;
}

.tour-text h3 {
  line-height: 1.3;
}

// the floating box is capped at ~50vh, so a step with a full paragraph needs
// tighter spacing to fit. A landscape phone gets a full-height drawer instead
// and has no such pressure, hence keying on the overlay rather than landscape.
.tour-text p {
  margin-top: 0.65em;
}

.tour-text {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.info-box {
  font-size: var(--font-size);
  color: var(--text-color);
  background: var(--background-color);
  border: 2px solid;
  border-radius: 5px;
  padding: 0.5rem;
  margin: 0.25rem;
  pointer-events: auto;
  border-color: var(--border-color);
}

.tour-sheet-header {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 2rem;
  padding: 0 0.25rem;
  font-weight: bold;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
  // v-touch listens passively, so without this the browser also gets the swipe (pull-to-refresh on Android)
  touch-action: none;
  position: relative;
  border-radius: 3px;
  transition: background-color 0.15s;

  // Open, the header is just the chevron, so it leaves the flow and sits in the
  // top-right corner where it is when collapsed; the step's text starts at the top
  // instead of under an empty row. Mouse only: on touch the open header holds the
  // grab bar and keeps its row (see the coarse-pointer query below).
  @media not all and (pointer: coarse) {
    &.tour-sheet-header-open {
      position: absolute;
      // the box's padding, so the chevron lands where it is in flow
      top: 0.5rem;
      right: 0.5rem;
      width: auto;
      z-index: 1;
    }
  }

  // grab handle, so the header reads as something to swipe. Shown only where the
  // primary pointer is a finger (see the media query below); swiping needs a touchscreen.
  &::before {
    display: none;
    content: "";
    position: absolute;
    // 0.5rem - 1.5px below the box's inner edge, the same spot as when open (below);
    // the collapsed header itself starts 0.5rem down, below the box's padding
    top: -1.5px;
    --grabber-width: 15%;
    left: calc((100% - var(--grabber-width))/2);
    width: var(--grabber-width);
    height: 3px;
    border-radius: 100px;
    // current color just takes the text color
    background: currentColor;
    opacity: 0.4;
    transition: opacity 0.15s;
  }

  // let a user know something happened here
  // colors are just stand-ins
  &:active {
    background-color: rgba(255, 255, 255, 0.1);

    &::before {
      opacity: 0.8;
    }
  }
  // https://jacobpadilla.com/writing/hover-media-query
  // can a user hover. 
  @media (hover: hover) {
    &:hover {
      background-color: rgba(255, 255, 255, 0.1);

      &::before {
        opacity: 0.8;
      }
    }
  }

  // Touch-first devices (phones, tablets) get the grab bar; everything else gets the
  // chevron, since a mouse can't swipe. Keyed on the *primary* pointer, so a
  // touchscreen laptop gets the chevron -- which still works there, as the whole
  // header is a button.
  @media (pointer: coarse) {
    &::before {
      display: block;
    }

    .tour-sheet-chevron {
      display: none;
    }

    // Open, the header is only the grab bar, so it shrinks to a thin strip reaching
    // up into the box's top padding and the text starts near the top. It stays in
    // flow rather than lying over the text, so a tap on the first line doesn't
    // collapse the sheet -- at the cost of a strip that's small for a finger.
    &.tour-sheet-header-open {
      height: 1.5rem;
      margin-top: -0.5rem;

      // pinned to the strip's top rather than centred, so making the strip taller
      // grows the touch area downward without moving the bar
      &::before {
        top: calc(0.5rem - 1.5px);
      }
    }
  }
}

// anchors to .selected-info above; sits over the step title's right end,
// which is short enough that they don't collide
.v-icon.tour-sheet-close {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  cursor: pointer;
}

// the close icon is out of flow, so a long title runs straight under it once the
// box is narrow -- reserve its 24px plus a gap. Keyed on the icon being present
// so a caller that supplies its own close control doesn't get the indent.
.selected-info:has(> .tour-sheet-close) h3 {
  padding-right: 2rem;
}


// the scrollable region: grows to fill whatever space tour-text-controls
// doesn't need, and scrolls on its own so the controls stay visible even
// when a step's text doesn't fit (notably in the floating overlay, where the
// box is capped at ~50vh rather than being full height)
.selected-info-scroll {
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  // The floating box is sized to its own content, but the responsive font-size
  // makes that a fractional number and the intrinsic height lands a hair under
  // what the text needs -- enough to raise a scrollbar on a step that visibly
  // fits. This absorbs the rounding; text that genuinely overflows still
  // scrolls, since the box stops growing at its max-height.
  padding-bottom: 2px;
}

// With the open header out of flow (mouse only, above), the sheet anchors it, and a
// header-sized float in the corner makes the first lines of text wrap around the
// chevron instead of under it.
@media not all and (pointer: coarse) {
  .tour-sheet:has(> .tour-sheet-header-open) {
    position: relative;
  }

  .tour-sheet:has(> .tour-sheet-header-open) .selected-info-scroll::before {
    content: "";
    float: right;
    width: 2rem;
    height: 2rem;
  }
}

.tour-text-controls {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  margin-top: 0.5rem;

  // Scoped to .tour-text-controls, so it catches Back/Next without 
  // touching the breadcrumb dots or the buttons a caller puts in 
  // the controls slot.
  .v-btn,
  :slotted(.v-btn) {
    border: 1px solid var(--accent-color);
  }

  .tour-back-button-hidden {
    visibility: hidden;
    pointer-events: none;
  }

  .tour-dots {
    flex: 1 1 0;
    min-width: 0;
    max-width: 14rem;
    margin: 0 auto;
    justify-content: space-evenly;
    padding: 0;

    .v-breadcrumbs-item {
      padding: 0 1px;
    }

    // divider="" still renders the divider items, and their padding is what
    // made the row too wide to fit
    .v-breadcrumbs-divider {
      padding: 0 2px;
    }

    button.tour-dot {
      padding: 0;
      --tour-dot-size: 0.5rem;
      font-size: var(--tour-dot-size);
      line-height: 1;
      color: white;
      background: none;
      border: none;
      cursor: pointer;
    }
    
    button.tour-dot-active {
      color: var(--accent-color);
      --font-delta: 0.25em;
      font-size: calc(var(--tour-dot-size) + var(--font-delta));
      margin: calc(-1*var(--font-delta));
      z-index: 10;
    }
  }
}

// the floating box is the short one, so its buttons shrink to leave the step's
// text as much of it as possible. The drawer layouts are roomier and keep the
// default button size.
.tour-text-controls .v-btn,
.tour-text-controls :slotted(.v-btn) {
  --v-btn-size: 0.75rem;
  --v-btn-height: 28px;
  font-size: var(--v-btn-size);
  min-width: 50px;
  padding: 0 12px;
}

.selected-info-tour {
  padding: 0.2em;
}
</style>
