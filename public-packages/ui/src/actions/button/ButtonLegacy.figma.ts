// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-856
// source=public-packages/ui/src/actions/button/Button.tsx
// component=Button

import figma from "figma";

import { legacyButtonTemplate } from "./ButtonLegacy.figma.helpers";

export default {
  id: legacyButtonTemplate.id,
  ...legacyButtonTemplate.render(figma.selectedInstance),
};
