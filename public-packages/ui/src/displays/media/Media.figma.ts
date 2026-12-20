// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18612
// source=public-packages/ui/src/displays/media/Media.tsx
// component=Media

import figma from "figma";

import { mediaTemplate } from "./Media.figma.helpers";

export default { id: mediaTemplate.id, ...mediaTemplate.render(figma.selectedInstance) };
