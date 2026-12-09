// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=344-12498
// source=packages/ui/src/sections/commerce-and-catalogs/property-listings/Listing.tsx
// component=Listing

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  factLabel: instance.getBoolean("Show fact label") ? instance.getString("Fact label") : undefined,
  kind: instance.getBoolean("Show kind") ? instance.getString("Kind") : undefined,
  layout: instance.getEnum("Layout", { Narrow: "narrow", Wide: "wide" }),
  title: instance.getString("Title"),
  value: instance.getString("Value"),
};

export default {
  example: figma.code`<Listing {...${JSON.stringify(props)}} image={image} />`,
  id: "mydevstudio-sections-property-listing",
  imports: ['import { Listing } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
