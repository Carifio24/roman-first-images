import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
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
        flyToMainImage(wtml, 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourEText["zoom-in"].text,
      setup: async () => {
        flySequence([tourEText["initialPosition"]], 5);
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      text: tourEText["explore"].text,
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourEText["where-next"].text,
      final: true,
    },
  ];
}
