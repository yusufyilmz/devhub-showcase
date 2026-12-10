// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18477
// source=packages/ui-v2/src/displays/logo-cloud/LogoCloudTile.tsx
// component=LogoCloudTile

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<LogoCloudTile>{${JSON.stringify(instance.getString("Logo#947:47"))}}</LogoCloudTile>`,
  id: "mydevstudio-v2-logo-cloud-tile",
  imports: ['import { LogoCloudTile } from "@shared/ui-v2/logo-cloud";'],
  metadata: { nestable: true },
};
