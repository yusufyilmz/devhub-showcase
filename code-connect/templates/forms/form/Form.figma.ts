// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4270
// source=packages/ui/src/forms/form/form.tsx
// component=Form

import figma from "figma";

export default {
  example: figma.code`<Form {...form}><form onSubmit={form.handleSubmit(onSubmit)}>{/* TextField + Button */}</form></Form>`,
  id: "mydevstudio-form",
  imports: ['import { Form } from "@shared/ui/form";'],
};
