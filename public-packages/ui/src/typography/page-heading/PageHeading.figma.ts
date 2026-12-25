// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=729-8114
// source=public-packages/ui/src/typography/page-heading/PageHeading.tsx
// component=PageHeading

import figma from "figma";

import { nestedExample } from "../../__mocks__/nested-example.figma.helpers";
import { buttonTemplate } from "../../actions/button/Button.figma.helpers";
import { legacyButtonTemplate } from "../../actions/button/ButtonLegacy.figma.helpers";

const instance = figma.selectedInstance;
const role = instance.getEnum("Heading", {
  "App page": "app-page",
  "Centered page": "centered-page",
  Cinematic: "cinematic",
  Landing: "landing",
  Off: "off",
  Standard: "standard",
  "Standard accent": "standard-accent",
});
const { renderProp } = figma.helpers.react;
const textEffect = instance.getEnum("textEffect", { glint: "glint", gradient: "gradient" });
const breadcrumb = instance.getBoolean("Show breadcrumb")
  ? instance.getString("Breadcrumb")
  : undefined;
const heading =
  role === "off"
    ? undefined
    : {
        accent: instance.getBoolean("Show accent")
          ? instance.getString("Accent phrase")
          : undefined,
        description: instance.getBoolean("Show description")
          ? instance.getString("Description")
          : undefined,
        eyebrow: instance.getBoolean("Show eyebrow") ? instance.getString("Eyebrow") : undefined,
        title: instance.getString("Title"),
      };
const primary = instance.getBoolean("Show primary action")
  ? instance.findInstance("Primary action")
  : undefined;
const secondary = instance.getBoolean("Show secondary action")
  ? instance.findInstance("Secondary action")
  : undefined;
const primaryCode =
  primary?.type === "INSTANCE"
    ? nestedExample(primary, buttonTemplate, legacyButtonTemplate)
    : undefined;
const secondaryCode =
  secondary?.type === "INSTANCE"
    ? nestedExample(secondary, buttonTemplate, legacyButtonTemplate)
    : undefined;
const marketing = role === "cinematic" || role === "landing";
const actions =
  instance.getBoolean("Show actions") && (primaryCode || secondaryCode)
    ? figma.code` actions={<>${marketing ? figma.code`${primaryCode}${secondaryCode}` : figma.code`${secondaryCode}${primaryCode}`}</>}`
    : undefined;

export default {
  example: figma.code`<PageHeading${renderProp("role", role)}${renderProp("breadcrumb", breadcrumb)}${renderProp("textEffect", textEffect)}${heading ? figma.code` heading={${JSON.stringify(heading)}}` : undefined}${actions} />`,
  id: "mystudio-page-header",
  imports: ['import { PageHeading } from "@mystudio/ui/page-heading";'],
};
