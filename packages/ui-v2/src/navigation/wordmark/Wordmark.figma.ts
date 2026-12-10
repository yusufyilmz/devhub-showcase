// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19719
// source=packages/ui-v2/src/navigation/wordmark/Wordmark.tsx
// component=Wordmark

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { lg: "lg", md: "md" });

export default {
  example: figma.code`<Wordmark${renderProp("size", size)} initials=${instance.getString("Initials")} />`,
  id: "mydevstudio-v2-wordmark",
  imports: ['import { Wordmark } from "@shared/ui-v2/wordmark";'],
  metadata: { nestable: true },
};
