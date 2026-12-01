import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourDText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourD(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourDText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourDText["initialPosition"]);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourDText["zoom-out"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourDText["zoom-in"].text,
      comparisons: ["tourD-1-hst"],
      setup: async () => {
        flyToAndFadeComparison("tourD-1-hst", 5);
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      comparisons: ["tourD-1-hst"],
      text: tourDText["explore"].text,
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
      text: tourDText["where-next"].text,
      objects: true,
      final: true,
      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
