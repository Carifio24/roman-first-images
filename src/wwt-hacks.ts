import { Place, CameraParameters, WWTControl } from "@wwtelescope/engine";
import { Classification, ImageSetType, SolarSystemObjects } from "@wwtelescope/engine-types";
import { engineStore } from "@wwtelescope/engine-pinia";
import { D2R, R2D } from "@wwtelescope/astro";
import type { View } from "./tour/tourActions";

declare global {
  interface Window {
    getView: typeof getView;
    getCenter: typeof getView;
    gotoView: typeof gotoView;
    setupMouseListener: typeof setupMouseListener;
  }
}

/** The current WWT view, in degrees. Run getView() in the browser console: it logs a "view" ready to paste into an object of interest. */
export function getView(): View {
  const store = engineStore();
  const { width, height } = WWTControl.singleton.renderContext;
  // RA comes back in hours (-12 to 12), Dec in degrees
  const point = WWTControl.singleton.getCoordinatesForScreenPoint(width / 2, height / 2);
  const view: View = {
    raDeg: (point.x * 15 + 360) % 360,
    decDeg: point.y,
    zoomDeg: store.zoomDeg,
    rollDeg: store.rollRad * R2D,
  };
  console.log(`"view": { "raDeg": ${view.raDeg}, "decDeg": ${view.decDeg}, "zoomDeg": ${view.zoomDeg}, "rollDeg": ${view.rollDeg} },`);
  return view;
}

export async function gotoView(view: View, instant=true) {
  const store = engineStore();
  return store.gotoRADecZoom({ instant, raRad: view.raDeg * D2R, decRad: view.decDeg * D2R, zoomDeg: view.zoomDeg, rollRad: view.rollDeg * D2R });
}

export function getMouseCoordinates(event: MouseEvent) {
  const store = engineStore();
  return store.findCoordinatesForScreenPoint({ x: event.offsetX, y: event.offsetY });
}

function showMouseCoordinates(event: MouseEvent) {
  const coords = getMouseCoordinates(event);
  console.log([coords.x, coords.y]);
}

function setupMouseListener() {
  window.addEventListener("mousedown", showMouseCoordinates);
}

window.getView = getView;
window.getCenter = getView;
window.gotoView = gotoView;
window.setupMouseListener = setupMouseListener;

interface Place2 extends Place {
  createCameraParams(
    name: string,
    camParams: CameraParameters,
    classification: Classification,
    constellation: string,
    type: ImageSetType,
    target: SolarSystemObjects,
  ): Place;
}

export function copyPlace(originalPlace: Place): Place {
  // Create a new Place object using the original's properties
  const copiedPlace = (Place as unknown as Place2).createCameraParams(
    originalPlace.get_name(),
    originalPlace.get_camParams().copy(), // Copy camera parameters
    originalPlace.get_classification(),
    originalPlace.get_constellation(),
    originalPlace.get_type(), // Ensure get_type is called correctly
    originalPlace.get_target(), // Ensure get_target is called correctly
  );

  // Copy additional properties
  copiedPlace.set_zoomLevel(originalPlace.get_zoomLevel());
  copiedPlace.set_studyImageset(originalPlace.get_studyImageset());
  copiedPlace.set_backgroundImageset(originalPlace.get_backgroundImageset());
  copiedPlace.set_annotation(originalPlace.get_annotation());
  copiedPlace.set_magnitude(originalPlace.get_magnitude());
  copiedPlace.set_distance(originalPlace.get_distance());
  copiedPlace.set_lat(originalPlace.get_lat());
  copiedPlace.set_lng(originalPlace.get_lng());
  copiedPlace.set_opacity(originalPlace.get_opacity());

  return copiedPlace;
}
