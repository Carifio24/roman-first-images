import { useFootprint } from "./composables/useFootprint";
import { footprints } from "./disembargo";

export const hubbleB = useFootprint({
  id: "hubble-b",
  footprint: footprints.hubbleB,
  show: false,
  color: "#ffea00",
  fixed: true,
});

export const jwstB = useFootprint({
  id: "jwst-b",
  footprint: footprints.jwstB,
  show: false,
  color: "#ffea00",
  fixed: true,
});
