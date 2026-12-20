import { getPortfolioCopy } from "@shared/types";
import { LocationMap } from "@shared/ui/location-map";

import { PreviewEmbed } from "../content/PreviewEmbed";
import { loadingLabels } from "../map-labels";
import type { SpecialViewOptions } from "../types";

/** Map section: a location map when both coordinates are set. */
export function SectionMapView({ section, language }: SpecialViewOptions) {
  const text = getPortfolioCopy(language);
  const options = section.options ?? {};
  if (options.latitude === undefined || options.longitude === undefined) return null;
  return (
    <PreviewEmbed>
      <LocationMap
        latitude={options.latitude}
        loadingLabel={loadingLabels[language ?? "en"]}
        loadLabel={text.loadMap}
        longitude={options.longitude}
        title={section.title}
        viewLabel={text.viewMap}
      />
    </PreviewEmbed>
  );
}
