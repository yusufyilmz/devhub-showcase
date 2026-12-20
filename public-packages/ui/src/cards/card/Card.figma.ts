// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-474
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

import { cardTemplate } from "./Card.figma.helpers";

export default { id: cardTemplate.id, ...cardTemplate.render(figma.selectedInstance) };
