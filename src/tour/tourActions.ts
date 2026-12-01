import { ref, watch } from "vue";
import { engineStore } from "@wwtelescope/engine-pinia";
import { ImageSetLayer, WWTControl } from "@wwtelescope/engine";
import { D2R, R2D } from "@wwtelescope/astro";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { comparisons, type ComparisonKey } from "../disembargo";

export function _fadeInLayer(layer: ImageSetLayer, duration = 1) {
  const startOpacity = layer.get_opacity();
  const dtMs = duration * 1000;

  const startTime = performance.now();


  // requestAnimationFrame loop to fade in the layer
  const fadeLoop = (time: number) => {
    const fraction = (time - startTime) / dtMs ;
    // lerp
    const newOpacity = startOpacity + (1 - startOpacity) * fraction;
    layer.set_opacity(newOpacity);
    if (fraction < 1) {
      requestAnimationFrame(fadeLoop);
    } else {
      layer.set_opacity(1);
    }
  };
  fadeLoop(startTime);

}
// show just these layers, lowest first
export function showImagesets(wtml: WtmlLoaderReturn, ...indices: number[]) {
  wtml.imagesetLayers.forEach((layer, index) => {
    layer.set_enabled(indices.includes(index));
    layer.set_opacity(1);
  });
}

interface ImagesetView {
  zoom: number; // vertical field of view, degrees
  roll?: number | "imageset";
  ra?: number;
  dec?: number;
  instant?: boolean;
  duration?: number;
}

export function goToImageset(
  wtml: WtmlLoaderReturn,
  index: number,
  view: ImagesetView,
) {
  const store = engineStore();
  const imageset = wtml.imagesets[index];
  if (!imageset) {
    return;
  }
  const rollDeg =
    view.roll === "imageset" ? imageset.get_rotation() : (view.roll ?? 0);
  store.gotoRADecZoom({
    raRad: (view.ra ?? imageset.get_centerX()) * D2R,
    decRad: (view.dec ?? imageset.get_centerY()) * D2R,
    zoomDeg: view.zoom * 6,
    rollRad: rollDeg * D2R,
    instant: view.instant ?? true,
    duration: view.duration,
  });
}

/** a labelled point on the sky, in degrees */
export interface ObjectOfInterest {
  name: string;
  /** where to look at it, roll included */
  view: View;
  description: string;
  /** comparison keys (see comparisons.ts) for this object */
  comparisons?: ComparisonKey | ComparisonKey[];
  radius?: number;
}

// the comparisons wtml, loaded once by the app; comparisons are found in it by key
let comparisonsWtml: WtmlLoaderReturn | null = null;

export function setComparisonsWtml(wtml: WtmlLoaderReturn) {
  comparisonsWtml = wtml;
}

function comparisonLayer(key: ComparisonKey | null) {
  if (key === null || comparisonsWtml === null) {
    return undefined;
  }
  // getImagesetByName matches any imageset whose name contains this one, so iset must be the full name
  const comparison = comparisons[key];
  if (comparison === undefined) {
    console.warn(`Unknown comparison key: ${key}`);
    return undefined;
  }
  const imageset = WWTControl.singleton.getImagesetByName(comparison.iset);
  if (imageset === null) {
    console.warn(`No loaded imageset for comparison ${key}`);
    return undefined;
  }
  return comparisonsWtml.imagesetLayers.find((layer) => layer.get_imageSet()?.get_url() === imageset.get_url());
}

/** the comparison's place in the comparisons wtml, for its thumbnail and position */
export function comparisonPlace(key: ComparisonKey) {
  const layer = comparisonLayer(key);
  return layer ? comparisonsWtml?.getPlaceForImagesetLayer(layer) : undefined;
}

/** the comparison's description from the comparisons wtml, "" if it has none */
export function comparisonDescription(key: ComparisonKey) {
  return comparisonPlace(key)?.htmlDescription ?? "";
}

// only one comparison is shown over the main image at a time
export const shownComparison = ref<ComparisonKey | null>(null);
export const comparisonOpacity = ref(0);
let fadeId = 0;

watch([shownComparison, comparisonOpacity], ([key, opacity]) => {
  comparisonLayer(key)?.set_opacity(opacity);
});

/** put this comparison over the main image (faded out unless visible), and take down whichever was there */
export function showComparison(key: ComparisonKey | null, visible = false) {
  fadeId += 1;
  comparisonLayer(shownComparison.value)?.set_opacity(0);
  comparisonOpacity.value = Number(visible);
  shownComparison.value = key;
}

/** fade to the comparison (to = true) or from it back to the main image (to = false) */
export function fadeComparison(key: ComparisonKey, to: boolean, duration = 1) {
  if (shownComparison.value !== key) {
    showComparison(key);
  }
  fadeId += 1;
  const id = fadeId;
  const startOpacity = comparisonOpacity.value;
  const endOpacity = Number(to);
  const dtMs = duration * 1000;
  const startTime = performance.now();

  return new Promise<void>((resolve) => {
    const fadeLoop = (time: number) => {
      if (id !== fadeId) {
        resolve();
        return;
      }
      const fraction = Math.min((time - startTime) / dtMs, 1);
      comparisonOpacity.value = startOpacity + (endOpacity - startOpacity) * fraction;
      if (fraction < 1) {
        requestAnimationFrame(fadeLoop);
      } else {
        resolve();
      }
    };
    fadeLoop(startTime);
  });
}

/** a camera view, in the same shape getView() returns */
export interface View {
  raDeg: number;
  decDeg: number;
  zoomDeg: number;
  rollDeg: number;
}

/** resolves true once the camera arrives, false if another move took over first */
export function goToView(view: View, instant = true, duration?: number): Promise<boolean> {
  const store = engineStore();
  return store
    .gotoRADecZoom({
      raRad: view.raDeg * D2R,
      decRad: view.decDeg * D2R,
      zoomDeg: view.zoomDeg,
      rollRad: view.rollDeg === undefined ? undefined : view.rollDeg * D2R,
      instant,
      duration,
    })
    .then(
      () => true,
      (error) => {
        if (error !== "superseded") {
          console.error(error);
        }
        return false;
      },
    );
}

export function flyToView(view: View, duration: number) {
  return goToView(view, false, duration);
}

/** fly through the views in order, stopping if another move takes over */
export async function flySequence(views: View[], duration: number) {
  for (const view of views) {
    if (!(await flyToView(view, duration))) {
      return;
    }
  }
}

export function flyToMainImage(wtml: WtmlLoaderReturn, duration: number) {
  const place = wtml.place;
  if (!place) {
    return Promise.resolve(false);
  }
  return flyToView(
    {
      raDeg: place.get_RA() * 15,
      decDeg: place.get_dec(),
      zoomDeg: place.get_zoomLevel() * 1.2,
      rollDeg: place.get_camParams().rotation * R2D,
    },
    duration,
  );
}

export function flyToComparison(key: ComparisonKey, duration: number) {
  const place = comparisonPlace(key);
  if (!place) {
    return Promise.resolve(false);
  }
  return flyToView(
    {
      raDeg: place.get_RA() * 15,
      decDeg: place.get_dec(),
      zoomDeg: place.get_zoomLevel(),
      rollDeg: place.get_camParams().rotation * R2D,
    },
    duration,
  );
}

/** put the comparison up with Roman showing, fly to it, then fade it in */
export async function flyToAndFadeComparison(key: ComparisonKey, duration: number) {
  showComparison(key);
  if (await flyToComparison(key, duration)) {
    await fadeComparison(key, true);
  }
}
