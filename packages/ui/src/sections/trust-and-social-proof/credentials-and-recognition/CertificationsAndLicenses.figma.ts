// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2354-4745
// source=packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/CertificationsLayout.tsx
// component=CertificationsLayout

import figma from "figma";

const node = figma.selectedInstance;
const heading = node.findInstance("SectionHeading");
const section = {
  id: `custom-credentials-${node.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: {
    description:
      heading.type === "INSTANCE" && heading.getBoolean("Show description")
        ? heading.getString("description")
        : undefined,
  },
  renderer: "cards",
  sectionType: "awards",
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
  visible: true,
};
let verifyLabel = "";
const items = ["Accessible Product Design", "Professional Practice License"].flatMap(
  (name, index) => {
    const item = node.findInstance(name);
    if (item.type !== "INSTANCE") return [];
    const button = item.findInstance("Verify credential");
    if (button.type === "INSTANCE") verifyLabel = button.getString("Label");
    const values = {
      body: item.getString("Issuer"),
      details: item.getBoolean("Show credential ID")
        ? [item.getString("Credential ID")]
        : undefined,
      id: `credential-${index + 1}`,
      period: item.getString("Issued"),
      title: item.getString("Credential name"),
      value: item.getBoolean("Show expiry") ? item.getString("Expiry") : undefined,
    };
    return [
      `{ ...${JSON.stringify(values)}, url:${item.getBoolean("Show verification action") ? `(credentialUrls[${index}] ?? "")` : '""'} }`,
    ];
  },
);
const props = {
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : "",
  note: node.getString("Credential note"),
  verifyLabel,
};

export default {
  example: figma.code`<CertificationsAndLicenses {...${JSON.stringify(props)}} section={{ ...${JSON.stringify(section, null, 2)},items:[${items.join(",\n")}] }} />`,
  id: "mydevstudio-catalog-2354-4745",
  imports: [
    'import { CertificationsAndLicenses } from "@shared/ui/sections/trust-and-social-proof";',
  ],
  metadata: { nestable: true },
};
