// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2057-1070
// source=packages/ui/src/sections/commerce-and-catalogs/order-summary/OrderSummary.tsx
// component=OrderSummary

import figma from "figma";

import { summarySnippet } from "./summary-snippet";

export default {
  example: figma.code`<OrderSummary {...${summarySnippet(figma.selectedInstance)}} />`,
  id: "mydevstudio-checkout-order-summary",
  imports: [
    'import { catalogArtwork, OrderSummary } from "@shared/ui/sections/commerce-and-catalogs";',
  ],
  metadata: { nestable: true },
};
