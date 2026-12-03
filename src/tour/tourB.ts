import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyThrough, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourBText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";
import { hubbleB, jwstB } from "@/footprintObjects";


export function createTourB(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourBText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourBText["initialPosition"]);
        hubbleB.show=true;
        jwstB.show=true;
      },
      showSlider: false,
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourBText["zoom-out"].text,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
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
      comparisons: ["tourB-1-hst"],
      setup: async () => {
        flyToAndFadeComparison("tourB-1-hst", 5);
      },
    },
    {
      // compare with other telescopes
      id: "explore",
      title: "",
      text: tourBText["explore"].text,
      comparisons: ["tourB-1-hst", "tourB-1-jwst"],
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
      text: tourBText["where-next"].text,
      objects: true,
      final: true,
      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
