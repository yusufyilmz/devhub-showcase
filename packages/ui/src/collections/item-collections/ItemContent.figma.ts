// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-19407
// source=packages/ui/src/collections/item-collections/ItemContent.tsx
// component=ItemContent

import figma from "figma";

const instance = figma.selectedInstance;
const value = instance.getString("Value#950:51");
const period = instance.getString("Period#950:53");
const body = instance.getString("Body#950:55");
const showValue = instance.getBoolean("Show value#950:52");
const showPeriod = instance.getBoolean("Show period#950:54");
const showDetails = instance.getBoolean("Show details#950:56");
const showLink = instance.getBoolean("Show link#950:57");

export default {
  example: figma.code`<ItemContent${showValue ? ` value={${JSON.stringify(value)}}` : ""}${showPeriod ? ` period={${JSON.stringify(period)}}` : ""} body={${JSON.stringify(body)}}${showDetails ? ` details={["Detail one", "Detail two"]}` : ""}${showLink ? ` href="https://example.com" linkLabel="Read more"` : ""} />`,
  id: "mydevstudio-v2-item-content",
  imports: ['import { ItemContent } from "@shared/ui/item-content";'],
};
