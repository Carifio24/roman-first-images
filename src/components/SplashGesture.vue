<template>
  <v-snackbar
    v-model="show"
    class="gesture-preview-overlay"
    :content-class="['gesture-preview', smallScreen ? 'small' : '']"
    rounded="large"
    :timeout="8000"
    location="bottom left"
    attach="#main-content"
    contained
    close-on-content-click
    :min-width="0"
  >
    <template #text>
      <div :class="['gesture-preview-container', smallScreen ? 'my-1 small' : 'my-2']">
        <div class="gesture-icon">
          <div class="gesture-icon__icon">
            <v-icon :size="iconSize">
              {{ touchscreen ? 'mdi-gesture-swipe' : 'mdi-cursor-move' }}
            </v-icon>
          </div>
          <div class="gesture-icon__label">
            PAN
          </div>
        </div>
        <div class="gesture-icon">
          <div class="gesture-icon__icon">
            <v-icon
              v-if="touchscreen"
              :size="iconSize"
            >
              mdi-gesture-pinch
            </v-icon>
            <div
              v-else
              class="two-icons"
            >
              <v-icon
                :size="iconSize"
              >
                mdi-minus-box-outline
              </v-icon>
              <v-icon
                :size="iconSize"
              >
                mdi-plus-box-outline
              </v-icon>
            </div>
          </div>
          <div class="gesture-icon__label">
            ZOOM
          </div>
        </div>
        <span class="gesture-and">&</span>
        <!-- a two-finger twist (the user guide's Rotate): MDI has no rotate gesture icon, so the zoom's two-finger hand
             (mdi-gesture-pinch) with its up and down arrows clipped off and a circling arrow in their place -->
        <div class="gesture-icon">
          <div class="gesture-icon__icon gesture-rotate">
            <v-icon
              class="gesture-rotate__hand"
              :size="iconSize"
            >
              mdi-gesture-pinch
            </v-icon>
            <v-icon
              class="gesture-rotate__arrow"
              :size="iconSize"
            >
              mdi-rotate-left
            </v-icon>
          </div>
          <div class="gesture-icon__label">
            ROTATE
          </div>
        </div>
        <span class="gesture-explore">to explore</span>
      </div>
    </template>
    <template
      #actions
    >
      <v-btn
        class="ms-2"
        icon="mdi-close"
        variant="tonal"
        density="compact"
        size="default"
        tabindex="0"
        @click.stop="handleClose"
        @keyup.enter.stop="handleClose"
      ></v-btn>
    </template>
  </v-snackbar>
</template>


<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
// import { supportsTouchscreen } from '@cosmicds/vue-toolkit';
const touchscreen = ref(true);
// const iconSize = ref('large');
import { useDisplay } from 'vuetify';
const show = defineModel<boolean>({default: true});
const smallScreen = useDisplay().smAndDown;
const iconSize = ref(smallScreen.value ? 'small' : 'large');

const props = defineProps({
  closeOnClick: {
    type: Boolean,
    default: true,
  }, 
});
const hide = () => show.value = false;

onMounted(() => {
  console.log('showing gesture preview');
  if (props.closeOnClick) {
    setTimeout(() => {
      window.addEventListener('pointerdown', hide, { once: true });
    }, 0);
  }
});

const emit = defineEmits(['close']);
const handleClose = () => {
  show.value = false;
  emit('close');
};

onUnmounted(() => {
  window.removeEventListener('pointerdown', hide);
});
</script>


<style>
.v-overlay.gesture-preview-overlay {
  margin: 0;
  padding: 0 0 1rem 1rem;
}

/* When the tour sheet floats (RomanFov.vue's #app.app-tour-sheet-overlay) it
   occupies the same lower-left corner of #main-content this would sit in, so
   push right to clear it. --drawer-width is defined on #app there, so the two
   can't drift apart. */
#app.app-tour-sheet-overlay .v-overlay.gesture-preview-overlay {
  padding-left: calc(var(--drawer-width) + 1rem);
}

.v-overlay__content.v-snackbar__wrapper.v-snackbar--variant-elevated.gesture-preview {
  border: 1px solid var(--accent-color);
  padding-inline: 0.75em;
  background-color: rgba(var(--v-theme-surface), 0.6);
  color: white;
}
.gesture-preview.small {
  padding-block: 0.5em;
}
.gesture-preview .v-snackbar__content {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}


.gesture-preview-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: fit-content;
  gap: 2em;
  font-size: 1.25em;
}

.gesture-preview-container.small {
  gap: 1.5em;
  font-size: 1em;
  margin: 0;
  padding: 0;
}

.gesture-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5em;
  /* font-size: 1.5rem; */
}

.gesture-icon__label {
  font-size: 0.8em;
}

.gesture-and {
  font-size: 1em;
  margin-inline: -0.5em;
}

.gesture-explore {
  /* width: fit-content; */
  font-size: 0.9em;
  margin-left: -0.5em;
}

/* the rotate icon: the pinch hand without its arrows (the glyph's left third, clipped), and the circling arrow, smaller,
   where they were */
.gesture-rotate {
  position: relative;
  display: inline-flex;
}

/* the arrows fill the glyph's top left, left of 28% and above 61% (the thumb's circle starts just below): that
   corner clipped out */
.gesture-rotate .v-icon.gesture-rotate__hand {
  clip-path: polygon(28% 0, 100% 0, 100% 100%, 0 100%, 0 61%, 28% 61%);
}

/* (.v-icon in the selectors outranks Vuetify's own position: relative on icons) */
.gesture-rotate .v-icon.gesture-rotate__arrow {
  position: absolute;
  top: 0;
  left: 0;
  transform: scale(0.5);
  transform-origin: top left;
}

.two-icons {
  display: flex;
  flex-direction: row;
  gap: 4px;
}
</style>
