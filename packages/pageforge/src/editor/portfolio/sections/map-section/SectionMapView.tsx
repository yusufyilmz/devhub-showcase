import { LocationMap } from "@shared/ui/location-map";

import { PreviewEmbed } from "../content/PreviewEmbed";
import type { SpecialViewOptions } from "../types";

/** Map section: a location map when both coordinates are set. */
export function SectionMapView({ section, language }: SpecialViewOptions) {
  const options = section.options ?? {};
  if (options.latitude === undefined || options.longitude === undefined) return null;
  return (
    <PreviewEmbed>
      <LocationMap
        language={language}
        latitude={options.latitude}
        longitude={options.longitude}
        title={section.title}
      />
    </PreviewEmbed>
  );
}
