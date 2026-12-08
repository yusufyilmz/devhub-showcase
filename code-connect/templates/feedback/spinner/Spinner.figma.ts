// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5540
// source=packages/ui/src/core/spinner.tsx
// component=Spinner

import figma from "figma";

export default {
  example: figma.code`<span role="status" className="inline-flex items-center gap-xs">
  <Spinner aria-hidden="true" />
  Preparing upload…
</span>`,
  id: "mydevstudio-feedback-spinner",
  imports: ['import { Spinner } from "@shared/ui/spinner";'],
};
