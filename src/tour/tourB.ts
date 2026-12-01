import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison, flyThrough } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourBText } from "../embargo/tourText-embargo";


export function createTourB(wtml: WtmlLoaderReturn): TourSetup[] {
  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourBText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourBText["initialPosition"]);
      },
      showSlider: false,
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourBText["zoom-out"].text,
      setup: async () => {
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageIPRotation"], 15],
          [tourBText["fullImageStraight"], { pan: 2 , roll: 4 }],
        );
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourBText["zoom-in"].text,
      setup: async () => {
        flySequence([tourBText["initialPosition"]], 5);
      },
    },
    {
      // compare with other telescopes
      id: "explore",
      title: "",
      text: tourBText["explore"].text,
      comparisons: ["tourB-1-hst", "tourB-1-jwst"],
      setup: async () => {
        showComparison("tourB-1-hst", true);
      },
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourBText["where-next"].text,
      final: true,
    },
  ];
}
