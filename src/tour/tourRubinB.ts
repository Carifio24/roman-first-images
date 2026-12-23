import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourRubinBText } from "../rubin/tourText-rubin";
import { featuredImagesetsSetup } from "./utils";


export function createTourRubinB(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourRubinBText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourRubinBText["initialPosition"]);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourRubinBText["zoom-out"].text,
      showGesture: true,
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourRubinBText["zoom-in"].text,
      setup: async () => {
        showComparison(null);
        flySequence([tourRubinBText["initialPosition"]], 5);
      },
    },
    {
      // explore
      id: "explore",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      text: tourRubinBText["explore"].text,
      
      setup: async () => {
        showComparison(null);
        flyToMainImage(wtml, 5);
      },
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourRubinBText["where-next"].text,
      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
