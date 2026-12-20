// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1355-5501
// source=public-packages/ui/src/editors/catalog-picker/CatalogPicker.tsx
// component=CatalogPicker

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", {
  Compact: "compact",
  Desktop: "desktop",
  Mobile: "mobile",
  Wide: "wide",
});
const state = instance.getEnum("Filter", { "No matches": "empty", Results: "results" });
const browseFirst = viewport === "desktop" || viewport === "mobile";
const heading = instance.getBoolean("Show heading")
  ? instance.findInstance(browseFirst ? "Section Library heading" : "Section library heading")
  : undefined;
const headingProp =
  heading?.type === "INSTANCE" && heading.hasCodeConnect()
    ? figma.code` heading={${heading.executeTemplate().example}}`
    : "";
const rows = state === "results" ? figma.code`{exampleRows}` : "";

export default {
  example: figma.code`<CatalogPicker${renderProp("filterLabel", instance.getString("Filter label"))}${renderProp("viewport", viewport)}${renderProp("state", state)}${headingProp} query={query} onQueryChange={setQuery} preview={preview}>${rows}</CatalogPicker>`,
  id: "mydevstudio-v2-catalog-picker",
  imports: ['import { CatalogPicker } from "@mydevstudio/ui/catalog-picker";'],
};
