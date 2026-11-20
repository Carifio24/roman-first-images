import { engineStore } from "@wwtelescope/engine-pinia";
import { ImageSetLayer, Place } from "@wwtelescope/engine";
import { D2R, R2D } from "@wwtelescope/astro";
import { useWtml } from "../composables/useWtmlLoader";

type WtmlLoaderReturn = ReturnType<typeof useWtml>;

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
  ra: number;
  dec: number;
  description: string;
}

/** a camera view, in the same shape getCenter() returns */
export interface View {
  raDeg: number;
  decDeg: number;
  zoomDeg: number;
  rollDeg?: number;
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

// each tour's main image place, in wtmlFiles order
let mainImagePlaces: Place[] = [];

export function setMainImagePlaces(places: Place[]) {
  mainImagePlaces = places;
}

export function flyToMainImage(index: number, duration: number) {
  const place = mainImagePlaces[index];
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
