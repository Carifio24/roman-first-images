<template>
  <v-snackbar
    v-model="show"
    class="gesture-preview-overlay"
    :content-class="['gesture-preview', smallScreen ? 'small' : '']"
    rounded="large"
    :timeout="15000"
    location="bottom left"
    attach="#main-content"
    contained
    close-on-content-click
    :min-width="0"
  >
    <template #text>
      <!-- A touchscreen's gestures as icons. With a mouse or trackpad (the main pointer fine, not coarse), a plain table
           instead: each action over what does it, with the mouse and then the keys -->
      <div
        v-if="touchscreen"
        :class="['gesture-preview-container', smallScreen ? 'my-1 small' : 'my-2']"
      >
        <div class="gesture-icon">
          <div class="gesture-icon__label">
            PAN
          </div>
          <div class="gesture-icon__icon">
            <v-icon :size="iconSize">
              mdi-gesture-swipe
            </v-icon>
          </div>
        </div>
        <div class="gesture-icon">
          <div class="gesture-icon__label">
            ZOOM
          </div>
          <div class="gesture-icon__icon">
            <v-icon :size="iconSize">
              mdi-gesture-pinch
            </v-icon>
          </div>
        </div>
        <!-- a two-finger twist (the user guide's Rotate): MDI has no rotate gesture icon, so the zoom's two-finger hand
             (mdi-gesture-pinch) with its up and down arrows clipped off and a circling arrow in their place -->
        <div class="gesture-icon">
          <div class="gesture-icon__label">
            ROTATE
          </div>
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
        </div>
      </div>
      <div
        v-else
        class="gesture-preview-container my-2"
      >
        <div class="gesture-table">
          <div></div>
          <div class="gesture-table__action">
            PAN
          </div>
          <div class="gesture-table__action">
            ZOOM
          </div>
          <div class="gesture-table__action">
            ROTATE
          </div>
          <div class="gesture-table__row-label">
            mouse:
          </div>
          <div>click + drag</div>
          <div>scroll</div>
          <div>Ctrl + click + drag</div>
          <div class="gesture-table__row-label">
            keys:
          </div>
          <div class="gesture-table__keys">
            W-A-S-D
          </div>
          <div class="gesture-table__keys">
            I-O
          </div>
          <div class="gesture-table__keys">
            Q-E
          </div>
        </div>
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
// A touchscreen's gestures, or a mouse's or trackpad's: by the main pointer (coarse for a finger), so a laptop with a
// touchscreen gets the mouse version, as that's what it's mostly used with
const touchscreen = ref(window.matchMedia("(pointer: coarse)").matches);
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

/* above its icon, as the mouse table's actions are above theirs, and styled as they are */
.gesture-icon__label {
  font-size: 0.8em;
  font-weight: bold;
  letter-spacing: 0.04em;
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

/* with a mouse or trackpad: three columns, each action over the mouse's way and then the keys', with the two rows
   labelled in a column of their own before them */
.gesture-table {
  display: grid;
  grid-template-columns: repeat(4, auto);
  column-gap: 1.5em;
  row-gap: 0.2em;
  justify-items: center;
  font-size: 0.85em;
}

.gesture-table__action {
  font-size: 0.95em;
  font-weight: bold;
  letter-spacing: 0.04em;
}

.gesture-table__row-label {
  justify-self: end;
  opacity: 0.8;
}

.gesture-table__keys {
  opacity: 0.8;
}
</style>
