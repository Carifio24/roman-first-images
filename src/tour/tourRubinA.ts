import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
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
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourRubinAText["zoom-in"].text,
      setup: async () => {
        flySequence([tourRubinAText["initialPosition"]], 5);
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      text: tourRubinAText["explore"].text,
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourRubinAText["where-next"].text,
      final: true,
    },
  ];
}
