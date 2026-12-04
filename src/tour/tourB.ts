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
        if (options?.instant ?? false) {
          goToView(tourBText["hubbleWebbZoomPosition"], true);
        } else {
          flyThrough(
            [tourBText["initialPosition"], 0],
            // [tourBText["initialPosition"], 3], 
            [tourBText["hubbleWebbZoomPosition"], 15],// change to 15
          );
        }
        // hubbleB.show=true;
        // jwstB.show=true;
      },
      showSlider: false,
    },
    {
      // opening shot, zoomed in close
      id: "cosmicCliffs",
      title: "",
      text: tourBText["cosmicCliffs"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourBText["hubbleWebbZoomPosition"], true);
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
      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        if (options?.instant ?? false) {
          goToView(tourBText["fullImageStraight"], true);
        } else {
          flyThrough(
            [tourBText["fullImageIPRotation"], 10], // change to 10
            [tourBText["fullImageStraight"], { pan: 2 , roll: 3 }],
          );
        }
      },
    },
    {
      id: "roman-fov",
      title: "",
      text: tourBText["roman-fov"].text,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
        );
      },
      showOptions: true,
      showRomanView: true,
    },
    {
      id: "slider",
      title: "",
      text: tourBText["slider"].text,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
        );
      },
      showOptions: true,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
    },
    {
      id: "objects",
      title: "",
      text: tourBText["objects"].text,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
        );
      },
      showOptions: true,
      showSlider: false,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourBText["zoom-in"].text,
      comparisons: ["tourB-1-hst"],
      setup: async (_step, _oldStep, options) => {
        const instant = options?.instant ?? false;
        flyToAndFadeComparison("tourB-1-hst", instant ? 0 : 5);
        // goToView(tourBText["hubblePosition"]);
      },
    },
    {
      // compare with other telescopes
      id: "explore",
      title: "",
      text: tourBText["explore"].text,
      comparisons: ["tourB-1-hst", "tourB-1-jwst"],
      objects: true,
      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        goToView(tourBText["hubbleWebbZoomPosition"], options?.instant ?? false);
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
