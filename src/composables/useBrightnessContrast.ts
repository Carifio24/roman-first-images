
import { ref, onBeforeUnmount, onMounted, watch } from "vue";

interface BrightnessContrastOptions {
  initialBrightness?: number;
  initialContrast?: number;
}

export function useBrightnessContrast(querySelector: string, options?: BrightnessContrastOptions) {

  const brightness = ref<number>(1);
  const contrast = ref<number>(1);

  const props: BrightnessContrastOptions = {
    initialBrightness: 1,
    initialContrast: 1,
    ...(options ?? {})
  };


  let filterSet = false;
  let observer: MutationObserver | null = null;

  function getTargetElement() {
    return document.querySelector(querySelector) as HTMLElement | null;
  }

  function parseValues() {
    const el = getTargetElement();
    if (el) {
      // const filter = el.style.filter;
      // regex for decimal https://stackoverflow.com/a/14550569/11594175
      // const brightnessMatch = filter.match(/brightness\(((\d+(?:\.\d+)?))\)/);
      // const contrastMatch = filter.match(/contrast\(((\d+(?:\.\d+)?))\)/);
      if (el.dataset.brightness) {
        brightness.value = parseFloat(el.dataset.brightness);
        filterSet = true;
      }
      if (el.dataset.contrast) {
        contrast.value = parseFloat(el.dataset.contrast);
        filterSet = true;
      }
    }
  }

  function setValues(brightness: number, contrast: number) {
    const el = getTargetElement();
    if (el) {
      el.style.filter = `brightness(${brightness}) contrast(${contrast})`;
      el.dataset.brightness = brightness.toString();
      el.dataset.contrast = contrast.toString();
      filterSet = true;
    }
  }

  watch([brightness, contrast], ([b, c]) => setValues(b, c));

  function initializeFilter() {
    const el = getTargetElement();
    if (el) {
      parseValues();
      if (!filterSet) {
        // If the element doesn't have brightness/contrast set, use the initial values
        const initialBrightness = props.initialBrightness ?? 1;
        const initialContrast = props.initialContrast ?? 1;
        brightness.value = initialBrightness;
        contrast.value = initialContrast;
        // this will trigger the watch to set the values on the element
        setValues(initialBrightness, initialContrast);
      }
    }
  }

  onMounted(() => {
    initializeFilter();

    if (!filterSet) {
      observer = new MutationObserver(() => {
        if (!filterSet && getTargetElement()) {
          initializeFilter();
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
  });

  return {
    brightness,
    contrast,
  };

}