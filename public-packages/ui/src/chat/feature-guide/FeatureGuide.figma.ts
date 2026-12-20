// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=994-20958
// source=public-packages/ui/src/chat/feature-guide/FeatureGuide.tsx
// component=FeatureGuide

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const agent = instance.getEnum("agent", {
  fitness: "fitness",
  portfolio: "portfolio",
  studio: "studio",
});
const state = instance.getEnum("state", { default: "default", "sync-error": "sync-error" });

export default {
  example: figma.code`<FeatureGuide${renderProp("agent", agent)} title="Build your portfolio" steps={steps} onMarkUsed={markUsed} onDisableTips={disableTips}${state === "sync-error" ? figma.code` syncError="Check your connection and try again."` : ""} />`,
  id: "mydevstudio-v2-feature-guide",
  imports: ['import { FeatureGuide } from "@mydevstudio/ui/feature-guide";'],
  metadata: { nestable: true },
};
