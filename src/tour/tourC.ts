import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourCText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourC(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourCText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourCText["initialPosition"]);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourCText["zoom-out"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourCText["zoom-in"].text,
      comparisons: ["tourC-4-hubble"],
      setup: async () => {
        flyToAndFadeComparison("tourC-4-hubble", 5);
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      comparisons: ["tourC-1", "tourC-2", "tourC-3-hubble", "tourC-4-hubble", "tourC-5-chandra", "tourC-ground"],
      text: tourCText["explore"].text,
      objects: true,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 5);
      },
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourCText["where-next"].text,
      objects: true,
      final: true,
      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
