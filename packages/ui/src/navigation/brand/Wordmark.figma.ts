// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19719
// source=packages/ui/src/navigation/brand/Wordmark.tsx
// component=Wordmark

import figma from "figma";

const instance = figma.selectedInstance;
const size = instance.getEnum("size", { lg: "lg", md: "md" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Wordmark name="Alex Rivera"${renderProp("size", size)} />`,
  id: "mydevstudio-wordmark",
  imports: ['import { Wordmark } from "@shared/ui/navigation";'],
};
