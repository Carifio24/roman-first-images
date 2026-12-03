import { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { addFeaturedImageset } from "../wwt-hacks";

export function featuredImagesetsSetup(wtml: WtmlLoaderReturn) {
  wtml.ready.then(() => {
    wtml.imagesets.forEach(imageset => addFeaturedImageset(imageset.get_name()));
    const place = wtml.place;
    const study = place.get_studyImageset();
    if (study) addFeaturedImageset(study.get_name());
  });
}
