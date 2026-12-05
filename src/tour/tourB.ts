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
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        goToView(tourBText["initialPosition"], options?.instant ?? false);
        hubbleB.show = true;
        jwstB.show = true;
      },
      showSlider: false,
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourBText["zoom-out"].text,
      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        hubbleB.show = false;
        jwstB.show = false;
        if (options?.instant ?? false) {
          goToView(tourBText['fullImageStraight'], true);
        } else {
          flyThrough(
            [tourBText["fullImageIPRotation"], 15],
            [tourBText["fullImageStraight"], { pan: 2 , roll: 4 }],
          );
        }
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "hubble-slide",
      title: "",
      text: tourBText["hubble-slide"].text,
      comparisons: ["tourB-1-hst"],
      setup: async (_oldStep, _newStep, options) => {
        const instant = options?.instant ?? false;
        flyToAndFadeComparison("tourB-1-hst", instant ? 0 : 5);
      },
    },
    {
      // compare with other telescopes
      title: "",

      //comment lines depending on which version of tourText-embargo.ts you are using
      id: "explore",
      text: tourBText["explore"].text,
      // id: "compare",
      // text: tourBText["compare"].text,

      comparisons: ["tourB-1-hst", "tourB-1-jwst"],
      objects: true,
      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        const instant = options?.instant ?? false;
        flyToMainImage(wtml, instant ? 0 : 5);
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
