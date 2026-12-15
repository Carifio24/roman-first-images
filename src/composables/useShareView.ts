import { engineStore } from "@wwtelescope/engine-pinia";
import { WWTControl } from "@wwtelescope/engine";
import { R2D } from "@wwtelescope/astro";
import { gotoView } from "../wwt-hacks";
import type { View } from "../tour/tourActions";

export interface ShareViewParams {
  view: View;
  image?: number;
  comparison?: string;
  opacity?: number;
  object?: string;
}

/** a view in a url's ?view=ra,dec,zoom,roll (degrees), or null if it has none or it doesn't parse */
export function parseViewParam(search=window.location.search): View | null {
  const numbers = new URLSearchParams(search).get("view")?.split(",").map(Number) ?? [];
  if (numbers.length !== 4 || !numbers.every(Number.isFinite)) {
    return null;
  }
  const [raDeg, decDeg, zoomDeg, rollDeg] = numbers;
  return { raDeg, decDeg, zoomDeg, rollDeg };
}

function parseNumberParam(key: string, search=window.location.search): number | null {
  const value = Number(new URLSearchParams(search).get(key));
  return isNaN(value) ? null : value;
}

export function parseImageParam(search=window.location.search): number | null {
  return parseNumberParam("image", search);
}

export function parseSliderParam(search=window.location.search): number | null {
  return parseNumberParam("opacity", search);
}

export function parseComparisonParam(search=window.location.search): string | null {
  return new URLSearchParams(search).get("comparison");
}

export function parseObjectParam(search=window.location.search): string | null {
  return new URLSearchParams(search).get("object");
}

/** a link to the camera's view, an image of it, and going to a link's view */
export function useShareView() {

  const view = parseViewParam();
  const store = engineStore();
  const sharedView = view ? {
    view,
    image: parseImageParam(),
    comparison: parseComparisonParam(),
    opacity: parseSliderParam(),
    object: parseObjectParam(),
  } : null;

  function viewUrl(state: Omit<ShareViewParams, "view">): string {
    const ra = (((store.raRad * R2D) % 360) + 360) % 360;
    const view = [ra.toFixed(5), (store.decRad * R2D).toFixed(5), store.zoomDeg.toPrecision(5), (store.rollRad * R2D).toFixed(2)];
    let url = `${window.location.origin}${window.location.pathname}?view=${view.join(",")}`;
    if (state.image != undefined) {
      url += `&image=${state.image}`;
    }
    if (state.comparison) {
      url += `&comparison=${state.comparison}`;
    }
    if (state.object) {
      url += `&object=${state.object}`;
    }
    if (state.opacity != undefined) {
      url += `&opacity=${state.opacity}`;
    }
    return url;
  }

  function goToSharedView() {
    return sharedView && sharedView.view ? gotoView(sharedView.view, true) : undefined;
  }

  /** the sky as a PNG data url. WWT doesn't keep its drawing buffer, so this renders a frame and reads it straight back */
  function captureImage(): string {
    WWTControl.singleton.renderOneFrame();
    return WWTControl.singleton.canvas.toDataURL("image/png");
  }

  return { sharedView, viewUrl, goToSharedView, captureImage };
}
