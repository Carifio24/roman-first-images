import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison, flyThrough, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourDText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";
import { hubbleD } from "@/footprintObjects";


export function createTourD(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourDText["intro"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        hubbleD.show=false;
        if (options?.instant ?? false) {
          goToView(tourDText["slide0End"], true);
        } else {
          flyThrough(
            [tourDText["initialPosition"], 0],
            [tourDText["slide0End"], 15],// change to 15
          );
        }
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourDText["zoom-out"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        hubbleD.show=false;
        flyToMainImage(wtml, options?.instant ? 0 : 10);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      id: "roman-explore",
      title: "",
      text: tourDText["roman-explore"].text,
      showGesture: true,
      setup: async () => {
        showComparison(null);
        hubbleD.show=false;
        flyToMainImage(wtml, 0);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      id: "roman-fov",
      title: "",
      text: tourDText["roman-fov"].text,
      showGesture: false,
      setup: async () => {
        showComparison(null);
        hubbleD.show=false;
        flyToMainImage(wtml, 0);
      },
      showLabels: false,
      showOptions: true,
      showRomanView: true,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      id: "slider",
      title: "",
      text: tourDText["slider"].text,
      setup: async () => {
        showComparison(null);
        hubbleD.show=false;
        flyToMainImage(wtml, 0);
      },
      showOptions: true,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      disabledButtons: ["about-image", "info", "images"],
    },
    
    {
      // compare with other telescopes
      openSliderPickers: true,
      id: "compare",
      title: "",
      text: tourDText["compare"].text,
      comparisons: ["tourD-1-hst"],
      setup: async (_step, _oldStep, options) => {
        flyToAndFadeComparison("tourD-1-hst", options?.instant ? 0 : 5);
        hubbleD.show=true;
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: false,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      id: "objects",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      text: tourDText["objects"].text,
      setup: async () => {
        showComparison(null);
        hubbleD.show=false;
        flyToMainImage(wtml, 0);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourDText["where-next"].text,
      
      setup: async () => {
        showComparison(null);
        hubbleD.show=false;
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
    },
  ];
}
