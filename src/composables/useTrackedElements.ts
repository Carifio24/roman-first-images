import { ref, watch, onUnmounted, onMounted, type Ref, computed, toValue, toRef } from "vue";
import { Matrix3d, WWTControl } from "@wwtelescope/engine";
import { engineStore } from "@wwtelescope/engine-pinia";
import { ImageSetType } from "@wwtelescope/engine-types";
import { D2R } from "@cosmicds/vue-toolkit";
interface WWTEngineStore extends ReturnType<typeof engineStore> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  $wwt?: any;
}

export interface ScreenLoc {
  x: number;
  y: number;
}

export interface WorldPosition {
  ra: number;
  dec: number;
}

export type Offset =
  { offsetX: number; offsetY: number } |
  { offsetRadius: number; offsetTheta: number } |
  { offsetRA: number; offsetDec: number };

export function checkPointContainedByDiv(point: { x: number; y: number }, divRect: DOMRect | null = null): boolean {
  if (divRect) {
    return point.x >= 0 && point.x <= divRect.width && point.y >= 0 && point.y <= divRect.height;
  }
  return point.x >= 0 && point.x <= window.innerWidth && point.y >= 0 && point.y <= window.innerHeight;
}

// Element Creation
function resolveElement(el: HTMLElement | string | null): HTMLElement | null {
  if (el === null) return null;
  if (typeof el === "string") {
    const foundElement = document.getElementById(el);
    if (foundElement) {
      return foundElement;
    } else {
      console.warn(`Element with ID '${el}' not found.`);
      return null;
    }
  }
  if (el instanceof HTMLElement) {
    return el;
  }
  console.warn("Provided element is not a valid HTMLElement or string ID.");
  return null;
}

export type Degree = number;
export type Radian = number;
export type HourAngle = number;

// converting LocationDegrees to an interface breaks something with TrackedElementData.
// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type LocationDegrees = {
  ra: Degree;
  dec: Degree;
}

export interface ScreenPosition {
  x: number;
  y: number;
}

export type TrackedElementData = LocationDegrees & Record<string, string | number> & { offset?: Offset };

export interface TrackedHTMLElement extends HTMLElement {
  trackedData: TrackedElementData;
  move: (pt: LocationDegrees) => void;
}

export interface UseTrackedElementsReturn {
  trackedElements: Ref<TrackedHTMLElement[]>;
  createTrackedElement: (pt: TrackedElementData, tag?: string, name?: string) => TrackedHTMLElement;
  removeTrackedElement: (el: TrackedHTMLElement) => void;
  updateElements: () => void;
  addTrackedElement: (element: TrackedHTMLElement) => void;
  updateOffScreenElements: Ref<boolean>;
  getScreenPositionAndVisibility: (el: TrackedHTMLElement) => [ScreenPosition, boolean];
  placeElement: (_el: HTMLElement | string | null, pt: LocationDegrees, name: string, offset?: Offset | null) => TrackedHTMLElement;
  getMarkerLayer: () => HTMLElement | null;
  hideElementByName: (name: string) => void;
  showElementByName: (name: string) => void;
  moveElementByName: (name: string, pt: LocationDegrees) => void;
}

/**
 * Where an RA/Dec point (in degrees) is on the screen, in CSS pixels, to a fraction of a pixel. The same as the store's
 * findScreenPointForRADec (WWT's getScreenPointForCoordinates and transformWorldPointToPickSpace) without its
 * Math.round: rounded, the labels moved in whole-pixel hops while the image under them moved smoothly, so they wobbled
 * against it by up to half a pixel. Uses the matrices of the frame WWT has just drawn, as WWT's own does.
 */
function findScreenPointForRADecUnrounded(store: WWTEngineStore, pt: LocationDegrees): ScreenPosition {
  if (store.backgroundImageset?.get_dataSetType() !== ImageSetType.sky) {
    throw new Error("can only find screen point for RA/Dec in sky mode");
  }
  const renderContext = WWTControl.singleton.renderContext;
  // WWT's Coordinates.sphericalSkyToCartesian (not in the engine's typings)
  const ra = pt.ra * D2R;
  const dec = pt.dec * D2R;
  const x = Math.cos(ra) * Math.cos(dec);
  const y = Math.sin(dec);
  const z = Math.sin(ra) * Math.cos(dec);

  let m = Matrix3d.multiplyMatrix(renderContext.get_world(), renderContext.get_view());
  m = Matrix3d.multiplyMatrix(m, renderContext.get_projection());
  const d = x * m.get_m14() + y * m.get_m24() + z * m.get_m34() + m.get_m44();
  const vx = (x * m.get_m11() + y * m.get_m21() + z * m.get_m31() + m.get_m41()) / d;
  const vy = (x * m.get_m12() + y * m.get_m22() + z * m.get_m32() + m.get_m42()) / d;
  return {
    x: (1 + vx) * renderContext.width / 2,
    y: (1 - vy) * renderContext.height / 2,
  };
}

let wwtReady = false;
async function waitForWWTReady(store: WWTEngineStore): Promise<void> {
  if (wwtReady) {
    return;
  }
  return store.waitForReady().then(() => {
    WWTControl.singleton.renderOneFrame();
    wwtReady = true;
  });
}


export function useTrackedPosition(raDeg: Ref<Degree> | Degree, decDeg: Ref<Degree> | Degree, offset: Offset, store: WWTEngineStore) {
  const ready = ref(false);
  const resizeObserver = ref<ResizeObserver | null>(null);

  waitForWWTReady(store).then(() => {
    ready.value = true;
    updatePosition = () => {
      if (!ready.value) {
        console.warn("WWT Engine is not ready yet.");
        return;
      }
      screenPoint.value = store.findScreenPointForRADec(worldPoint.value);
    };

    const parentElement = store.$wwt.inst.ctl.canvas.parentElement as HTMLElement;
    if (parentElement) {
      resizeObserver.value = new ResizeObserver(() => {
        updatePosition();
      });
      resizeObserver.value.observe(parentElement);
    }
  });

  onUnmounted(() => {
    resizeObserver.value?.disconnect();
  });

  const ra = toRef(raDeg) as Ref<Degree>;
  const dec = toRef(decDeg) as Ref<Degree>;

  const worldPoint = computed(() => {
    return {
      ra: toValue(ra) as Degree, dec: toValue(dec) as Degree
    };
  });

  const toRad = ({ ra, dec }: LocationDegrees): { ra: Radian; dec: Radian } => {
    return {
      ra: ((ra * Math.PI) / 180) as Radian,
      dec: ((dec * Math.PI) / 180) as Radian,
    };
  };

  const worldPointRad = computed(() => toRad(worldPoint.value));

  const screenPoint = ref<ScreenPosition>({ x: 0, y: 0 });

  let updatePosition = () => {
    console.warn("WWT Engine is not ready yet.");
  };

  watch(
    () => [store.raRad, store.decRad, store.zoomDeg, store.rollRad],
    () => {
      updatePosition();
    },
  );

  watch([ra, dec], () => {
    console.log(`Updating position for RA: ${ra.value}, Dec: ${dec.value}`);
    updatePosition();
  });

  updatePosition();

  return { screenPoint, worldPoint, worldPointRad, ra, dec };
}

export interface UseTrackedElementsOptions {
  pixelTolerance?: number;
}

/**
 * Sets up and manages tracked HTML elements that move with the WWT frame.
 */
let instance: UseTrackedElementsReturn | null = null;
export function useTrackedElements(store: WWTEngineStore, options?: UseTrackedElementsOptions): UseTrackedElementsReturn {
  if (instance) {
    return instance as UseTrackedElementsReturn;
  }
  // WWT setup
  const parentElement = ref<HTMLElement | null>(null);
  const ready = ref(false);
  const trackedElements = ref<TrackedHTMLElement[]>([]);
  const parentElementRect = ref(null as DOMRect | null);
  const resizeObserver = ref(null as ResizeObserver | null);
  const updateOffScreenElements = ref(false);

  const elementVisibilityCache = new Map<string, "hidden" | "visible">();
  const observer = new MutationObserver(() => {
    elementVisibilityCache.forEach((visibility, name) => {
      const el = getElementByName(name);
      if (el) {
        el.style.visibility = visibility;
        elementVisibilityCache.delete(name);
      }
    });
  });

  function initializeParentElement() {
    parentElement.value = (WWTControl.singleton as unknown as { canvas: HTMLCanvasElement }).canvas;
  }

  function getMarkerLayer(): HTMLElement | null {
    return (parentElement.value as HTMLElement) ?? null;
  }

  const addTrackedElement = (element: TrackedHTMLElement) => {
    trackedElements.value.push(element);
  };

  function applyUniformStyles(el: TrackedHTMLElement) {
    el.style.position = "absolute";
    el.style.transformOrigin = "center center";
    el.move = (pt: LocationDegrees) => {
      if (!ready.value) {
        console.warn("WWT Engine is not ready yet.");
        return;
      }
      el.trackedData.ra = pt.ra;
      el.trackedData.dec = pt.dec;
      const screenPos = getScreenPosition(el);
      updateElementScreenPosition(el as TrackedHTMLElement, screenPos, options?.pixelTolerance ?? 0);
    };
  }

  /**
   * Places an HTML element at a specified RA/Dec location.
   * @param elt {HTMLElement | string | null} The ID for the element (or the element itself).
   * @param pt {ra: Degree, dec: Degree, ....} Other values will be added to the elements trackedData attribute
   */
  function placeElement(
    elt: HTMLElement | string | null,
    pt: LocationDegrees,
    name: string,
    offset?: Offset | null,
  ): TrackedHTMLElement {
    const el = resolveElement(elt) as TrackedHTMLElement;
    if (el === null) {
      console.warn("Element is null, cannot place it.");
      return null as unknown as TrackedHTMLElement;
    }

    applyUniformStyles(el);

    el.classList.add("tracked-element");
    el.trackedData = pt as TrackedElementData;
    if (offset) {
      el.trackedData.offset = offset;
    }
    el.dataset.name = name;
    el.dataset.originalRa = pt.ra.toString();
    el.dataset.originalDe = pt.dec.toString();

    addTrackedElement(el);

    return el;
  }

  function _createElement(pt: { x: number; y: number }, tag = "div"): HTMLElement {
    const marker = document.createElement(tag);
    applyUniformStyles(marker as TrackedHTMLElement);
    // at the top left, moved from there by translate (see updateElementScreenPosition)
    marker.style.left = "0";
    marker.style.top = "0";
    marker.style.translate = `${pt.x}px ${pt.y}px`;
    return marker;
  }

  /**
   * Creates a new tracked HTML element at a specified RA/Dec location.
   * @param pt {ra: Degree, dec: Degree, ...} The RA/Dec location of the element.
   * @param tag {string} The HTML tag to use for the element (default is 'div').
   * @param name {string} An optional name for the element, used to create a custom CSS class.
   */
  function createTrackedElement(pt: TrackedElementData, tag = "div", name = ""): TrackedHTMLElement {
    const element = _createElement({ x: 0, y: 0 }, tag) as TrackedHTMLElement;
    element.classList.add("tracked-element");

    if (name) {
      element.dataset.name = name;
      const validName = name.replace(/[^a-zA-Z0-9-_]/g, ""); // sanitize name for CSS class usage

      element.classList.add(`tracked-element__${validName}`);
    }

    element.trackedData = pt;

    addTrackedElement(element);
    return element;
  }

  // Element Updating

  /**
   * Updates the screen position of a tracked element.
   */
  function updateElementScreenPosition(el: TrackedHTMLElement, screenPos: ScreenPosition, tolerance: number) {
    const currentX = Number(el.dataset.screenX);
    const currentY = Number(el.dataset.screenY);
    let needsUpdate = true;
    if (isNaN(currentX) || isNaN(currentY)) {
      needsUpdate = true;
    } else if (tolerance > 0) {
      needsUpdate = Math.abs(currentX - screenPos.x) ** 2 + Math.abs(currentY - screenPos.y) ** 2 >= tolerance ** 2;
    }
    if (needsUpdate) {
      // CSS's translate property, rather than left/top: drawn at a fraction of a pixel, and composed with the element's
      // own transform (its translate(-50%, -50%) centring) and its hover scale rather than replacing them
      el.style.translate = `${screenPos.x}px ${screenPos.y}px`;
      el.dataset.screenX = screenPos.x.toString();
      el.dataset.screenY = screenPos.y.toString();
    }
  }

  function getWorldPosition(el: TrackedHTMLElement): WorldPosition {
    const pt: WorldPosition = { ra: el.trackedData.ra, dec: el.trackedData.dec };
    const offset = el.trackedData.offset;
    if (offset && ("offsetRA" in offset)) {
      return { ra: pt.ra + offset.offsetRA, dec: pt.dec + offset.offsetDec };
    }
    return pt;
  }

  function getScreenPosition(el: TrackedHTMLElement): ScreenPosition {
    const world = getWorldPosition(el);
    let screen = findScreenPointForRADecUnrounded(store, world);
    const offset = el.trackedData.offset;
    if (offset && "offsetX" in offset) {
      screen.x += offset.offsetX;
      screen.y += offset.offsetY;
    }
    if (offset && "offsetTheta" in offset) {
      const angle = -offset.offsetTheta * D2R;
      const fov = store.zoomDeg / 6;
      const adjustedRadius = (offset.offsetRadius / fov) * WWTControl.singleton.renderContext.height / 2;
      screen = { x: screen.x + adjustedRadius * Math.cos(angle), y: screen.y + adjustedRadius * Math.sin(angle) };
    }
    return screen;
  }

  /**
   * Checks if a tracked element is visible on the screen and returns its screen position.
   */
  function getScreenPositionAndVisibility(el: TrackedHTMLElement): [ScreenPosition, boolean] {
    const screen = getScreenPosition(el);
    const visible = inFrontOfCamera(getWorldPosition(el)) && checkPointContainedByDiv(screen, parentElementRect.value);
    return [screen, visible];
  }

  /**
   * Whether a point on the sky is within 90 degrees of the view's center, i.e. in front of the camera. WWT's
   * findScreenPointForRADec also projects points behind the camera onto the screen, mirrored through its center, so
   * without this an element for something on the far side of the sky shows up as a ghost when looking the other way.
   */
  function inFrontOfCamera(world: WorldPosition): boolean {
    const ra = world.ra * D2R;
    const dec = world.dec * D2R;
    return Math.sin(dec) * Math.sin(store.decRad) + Math.cos(dec) * Math.cos(store.decRad) * Math.cos(ra - store.raRad) > 0;
  }

  /**
   * Updates the screen positions of all tracked elements, hiding those that are off-screen.
   */
  function updateElements() {
    if (!ready.value || parentElement.value === null) {
      console.warn("WWT Engine is not ready or parent element is not set.");
      return;
    }
    if (store.backgroundImageset?.get_dataSetType() !== ImageSetType.sky) return;

    trackedElements.value.forEach((el) => {
      const [screenPos, onscreen] = getScreenPositionAndVisibility(el as TrackedHTMLElement);

      if (onscreen || updateOffScreenElements.value) {
        updateElementScreenPosition(el as TrackedHTMLElement, screenPos, options?.pixelTolerance ?? 0);
      }
      el.style.display = onscreen ? "block" : "none";
    });
  }

  /**
   * Removes a tracked element from the list and from the DOM.
   */
  function removeTrackedElement(el: TrackedHTMLElement) {
    const index = trackedElements.value.indexOf(el);
    if (index > -1) {
      trackedElements.value.splice(index, 1);
    }
    el.remove();
  }

  function getElementByName(name: string): TrackedHTMLElement | null {
    return (trackedElements.value.find((el) => el.dataset.name === name) as TrackedHTMLElement) || null;
  }

  function hideElementByName(name: string) {
    const el = getElementByName(name);
    if (el) {
      el.style.visibility = "hidden";
    } else {
      elementVisibilityCache.set(name, "hidden");
    }
  }

  function showElementByName(name: string) {
    const el = getElementByName(name);
    if (el) {
      el.style.visibility = "visible";
    } else {
      elementVisibilityCache.set(name, "visible");
    }
  }

  function moveElementByName(name: string, pt: LocationDegrees) {
    const el = getElementByName(name);
    if (el) {
      const screenPos = findScreenPointForRADecUnrounded(store, pt);
      updateElementScreenPosition(el, screenPos, options?.pixelTolerance ?? 0);
    } else {
      console.warn(`Element with name '${name}' not found.`);
    }
  }

  // Watchers, Lifecycle, and Cleanup

  watch(parentElement, (newElement) => {
    if (newElement) {
      parentElementRect.value = newElement.getBoundingClientRect();
    }
  });

  watch(ready, updateElements);
  watch(() => store.backgroundImageset, updateElements);
  watch(() => [store.raRad, store.decRad, store.zoomDeg, store.rollRad], updateElements);
  watch(parentElementRect, updateElements);
  watch(updateOffScreenElements, updateElements);

  onMounted(() => {
    waitForWWTReady(store).then(() => {
      // 1. Make sure we have a parent element
      initializeParentElement();

      // 2. Set up the Resize Observer
      if (parentElement.value !== null) {
        resizeObserver.value = new ResizeObserver(() => {
          if (parentElement.value === null) return;
          parentElementRect.value = parentElement.value.getBoundingClientRect();
        });
        if (resizeObserver.value) {
          resizeObserver.value.observe(parentElement.value as HTMLElement);
        }
        ready.value = true;
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  });

  onUnmounted(() => {
    resizeObserver.value?.disconnect();
    trackedElements.value.forEach((el) => el.remove());
    observer.disconnect();
    instance = null;
  });

  instance = {
    trackedElements: trackedElements as Ref<TrackedHTMLElement[]>,
    createTrackedElement,
    removeTrackedElement,
    updateElements,
    addTrackedElement,
    updateOffScreenElements,
    getScreenPositionAndVisibility,
    placeElement,
    getMarkerLayer,
    hideElementByName,
    showElementByName,
    moveElementByName,
  };

  return instance as UseTrackedElementsReturn;
}
