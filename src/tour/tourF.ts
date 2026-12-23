import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourFText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourF(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourFText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourFText["initialPosition"]);
      },
      showOptions: false,
      showLabels: false,
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourFText["zoom-out"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 10);
      },
      showOptions: false,
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourFText["zoom-in"].text,
      comparisons: ["tourF-zoom-hst"],
      setup: async () => {
        flyToAndFadeComparison("tourF-zoom-hst", 5);
      },
      showOptions: false,
    },
    {
      // explore
      id: "explore",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      text: tourFText["explore"].text,
      
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 5);
      },
      showLabels: true,
      showOptions: true,
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourFText["where-next"].text,
      
      setup: async () => {
        showComparison(null);
      },
      showLabels: true,
      showOptions: true,
    },
  ];
}
