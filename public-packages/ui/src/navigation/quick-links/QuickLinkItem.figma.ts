// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4523
// source=public-packages/ui/src/navigation/quick-links/QuickLinkItem.tsx
// component=QuickLinkItem

import figma from "figma";

import { quickLinkTemplate } from "./QuickLinkItem.figma.helpers";

export default { id: quickLinkTemplate.id, ...quickLinkTemplate.render(figma.selectedInstance) };
