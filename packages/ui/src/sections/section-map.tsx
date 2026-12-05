import { LocationMap } from "../display";
import type { SpecialViewOptions } from "./section-presentation-types";

/** Map section: a location map when both coordinates are set. */
export function SectionMapView({ section }: SpecialViewOptions) {
  const options = section.options ?? {};
  if (options.latitude === undefined || options.longitude === undefined) return null;
  return (
    <LocationMap latitude={options.latitude} longitude={options.longitude} title={section.title} />
  );
}
