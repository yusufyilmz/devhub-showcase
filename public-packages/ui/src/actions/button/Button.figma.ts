// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-1103
// source=public-packages/ui/src/actions/button/Button.tsx
// component=Button

import figma from "figma";

import { buttonTemplate } from "./Button.figma.helpers";

export default { id: buttonTemplate.id, ...buttonTemplate.render(figma.selectedInstance) };
