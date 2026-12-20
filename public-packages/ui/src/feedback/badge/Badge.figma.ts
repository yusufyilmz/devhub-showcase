// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2260
// source=public-packages/ui/src/feedback/badge/Badge.tsx
// component=Badge

import figma from "figma";

import { badgeTemplate } from "./Badge.figma.helpers";

export default { id: badgeTemplate.id, ...badgeTemplate.render(figma.selectedInstance) };
