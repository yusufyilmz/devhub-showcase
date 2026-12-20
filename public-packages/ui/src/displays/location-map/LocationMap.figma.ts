// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18569
// source=public-packages/ui/src/displays/location-map/LocationMap.tsx
// component=LocationMap

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title");

export default {
  example: figma.code`<LocationMap latitude={41.3874} longitude={2.1686} title={${JSON.stringify(title)}} />`,
  id: "mydevstudio-v2-location-map",
  imports: ['import { LocationMap } from "@mydevstudio/ui/location-map";'],
};
