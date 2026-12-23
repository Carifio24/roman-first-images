import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourEText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourE(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourEText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourEText["initialPosition"]);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourEText["zoom-out"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourEText["zoom-in"].text,
      comparisons: ["tourE-hubble"],
      setup: async () => {
        flyToAndFadeComparison("tourE-hubble", 5);
      },
    },
    {
      // explore
      id: "explore",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      text: tourEText["explore"].text,
      
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 5);
      },
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourEText["where-next"].text,
      
      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
