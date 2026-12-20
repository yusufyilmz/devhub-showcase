// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-19407
// source=public-packages/ui/src/collections/item-collections/ItemContent.tsx
// component=ItemContent

import figma from "figma";

const instance = figma.selectedInstance;
const value = instance.getString("Value");
const period = instance.getString("Period");
const body = instance.getString("Body");
const showValue = instance.getBoolean("Show value");
const showPeriod = instance.getBoolean("Show period");
const showDetails = instance.getBoolean("Show details");
const showLink = instance.getBoolean("Show link");

export default {
  example: figma.code`<ItemContent${showValue ? ` value={${JSON.stringify(value)}}` : ""}${showPeriod ? ` period={${JSON.stringify(period)}}` : ""} body={${JSON.stringify(body)}}${showDetails ? ` details={["Detail one", "Detail two"]}` : ""}${showLink ? ` href="https://example.com" linkLabel="Read more"` : ""} />`,
  id: "mydevstudio-v2-item-content",
  imports: ['import { ItemContent } from "@mydevstudio/ui/item-content";'],
};
