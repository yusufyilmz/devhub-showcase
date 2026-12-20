import { LocationMap } from "../../displays/location-map";
import { getPortfolioCopy } from "../../portfolio/languages";
import { PreviewEmbed } from "../content/PreviewEmbed";
import type { SpecialViewOptions } from "../types";
import { loadingLabels } from "./map-labels";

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
