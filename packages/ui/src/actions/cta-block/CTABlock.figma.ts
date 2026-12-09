// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=122-517
// source=packages/ui/src/actions/cta-block/CTABlock.tsx
// component=CTABlock

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const headingId = `cta-heading-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
const authored = String(instance.getPropertyValue("variant"));
const variant = authored.startsWith("landing") ? "landing" : "standard";
const layout = authored.endsWith(" compact") ? "compact" : undefined;
const title = instance.getString("title");
const eyebrow = instance.getBoolean("Show eyebrow") ? instance.getString("eyebrow") : undefined;
const description = instance.getBoolean("Show description")
  ? instance.getString("description")
  : undefined;
const note = instance.getBoolean("Show note") ? instance.getString("note") : undefined;

const actions = instance.getBoolean("Show actions")
  ? instance.getInstanceSwap("actions")
  : undefined;
const primaryAction = actions?.type === "INSTANCE" ? actions.findInstance("Primary action") : null;
const action = primaryAction?.type === "INSTANCE" ? primaryAction : actions;
const actionCode = action?.type === "INSTANCE" ? action.executeTemplate().example : null;
const secondaryAction =
  actions?.type === "INSTANCE" && actions.getBoolean("Show secondary action")
    ? actions.findInstance("Secondary action")
    : undefined;
const secondaryCode =
  secondaryAction?.type === "INSTANCE" ? secondaryAction.executeTemplate().example : undefined;

const content = instance.getBoolean("Show children")
  ? instance.getInstanceSwap("children")
  : undefined;
const copy = content?.type === "INSTANCE" ? content.findText("Content copy") : null;
const children =
  copy?.type === "TEXT"
    ? figma.code`<p>{${JSON.stringify(copy.textContent)}}</p>`
    : content?.type === "INSTANCE"
      ? content.executeTemplate().example
      : null;

export default {
  example: figma.code`<CTABlock${renderProp("headingId", headingId)}${renderProp("variant", variant)}${renderProp("layout", layout)}${renderProp("title", title)}${renderProp("eyebrow", eyebrow)}${renderProp("description", description)}${renderProp("note", note)}${
    actionCode ? figma.code` actions={<>${actionCode}${secondaryCode}</>}` : null
  }${children ? figma.code`>${children}</CTABlock>` : " />"}`,
  id: "mydevstudio-cta-block",
  imports: ['import { CTABlock } from "@shared/ui/actions";'],
  metadata: { nestable: true },
};
