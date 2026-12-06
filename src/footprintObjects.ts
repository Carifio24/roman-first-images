import { useFootprint } from "./composables/useFootprint";
import { footprints } from "./disembargo";
import { FOOTPRINT_COLORS } from "./plugins/vuetify";

export const hubbleB = useFootprint({
  id: "hubble-b",
  footprint: footprints.hubbleB,
  show: false,
  color: FOOTPRINT_COLORS.hubble,
  fixed: true,
});

export const jwstB = useFootprint({
  id: "jwst-b",
  footprint: footprints.jwstB,
  show: false,
  color: FOOTPRINT_COLORS.jwst,
  fixed: true,
});

export const hubbleD = useFootprint({
  id: "hubble-d",
  footprint: footprints.hubbleD,
  show: false,
  color: FOOTPRINT_COLORS.hubble,
  fixed: true,
});
