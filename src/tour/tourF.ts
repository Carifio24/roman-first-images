import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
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
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourFText["zoom-out"].text,
      setup: async () => {
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourFText["zoom-in"].text,
      setup: async () => {
        flySequence([tourFText["initialPosition"]], 5);
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      text: tourFText["explore"].text,
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourFText["where-next"].text,
      final: true,
    },
  ];
}
