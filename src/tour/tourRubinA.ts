import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourRubinAText } from "../rubin/tourText-rubin";
import { featuredImagesetsSetup } from "./utils";


export function createTourRubinA(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourRubinAText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourRubinAText["initialPosition"]);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourRubinAText["zoom-out"].text,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourRubinAText["zoom-in"].text,
      comparisons: ["tourRubinA-1-hst"],
      setup: async () => {
        flyToAndFadeComparison("tourRubinA-1-hst", 5);
      },
    },
    {
      // explore
      id: "explore",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      showGesture: true,
      text: tourRubinAText["explore"].text,
      
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 5);
      },
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourRubinAText["where-next"].text,
      
      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
