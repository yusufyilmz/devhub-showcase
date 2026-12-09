// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=344-12770
// source=packages/ui/src/sections/contact-and-conversion/social-links/SocialLinkRow.tsx
// component=SocialLinkRow

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", { Narrow: "narrow", Wide: "wide" }) ?? "wide";
const domain = instance.getString("Domain");
const body = instance.getString("Body");
const initial = instance.getString("Initial");
const title = instance.getString("Title");

// The browser applies the Figma State variants on hover and keyboard focus.
export default {
  example: figma.code`<SocialLinkRow
  body={${JSON.stringify(body)}}
  domain={${JSON.stringify(domain)}}
  href="https://example.com/portfolio"
  initial={${JSON.stringify(initial)}}
  layout={${JSON.stringify(layout)}}
  title={${JSON.stringify(title)}}
/>`,
  id: "mydevstudio-social-links-link-row",
  imports: ['import { SocialLinkRow } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
