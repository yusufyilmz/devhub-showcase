// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=262-5874
// source=packages/ui/src/sections/services-and-pricing/services/ServiceItem.tsx
// component=ServiceItem

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  style: instance.getEnum("Style", {
    Card: "card",
    "Disclosure closed": "disclosure-closed",
    "Disclosure open": "disclosure-open",
    List: "list",
  }),
  title: instance.getString("Title"),
};
const action = instance.getBoolean("Show action")
  ? ` action={<a href={serviceHref} className="underline">{${JSON.stringify(instance.getString("Action"))}}</a>}`
  : "";

export default {
  example: figma.code`<Item {...${JSON.stringify(props, null, 2)}}${action} />`,
  id: "mydevstudio-sections-service-item",
  imports: ['import { Item } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
