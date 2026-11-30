import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourAText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourA(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourAText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourAText["initialPosition"]);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourAText["zoom-out"].text,
      setup: async () => {
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourAText["zoom-in"].text,
      setup: async () => {
        flySequence([tourAText["initialPosition"]], 5);
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      text: tourAText["explore"].text,
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourAText["where-next"].text,
      final: true,
    },
  ];
}
