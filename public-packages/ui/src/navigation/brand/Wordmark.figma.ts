// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19719
// source=public-packages/ui/src/navigation/brand/Wordmark.tsx
// component=Wordmark

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { lg: "lg", md: "md" });

export default {
  example: figma.code`<Wordmark${renderProp("size", size)}${renderProp("initials", instance.getString("Initials"))} />`,
  id: "mydevstudio-v2-wordmark",
  imports: ['import { Wordmark } from "@mydevstudio/ui/brand";'],
  metadata: { nestable: true },
};
