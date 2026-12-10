// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4173
// source=packages/ui-v2/src/forms/calendar/Calendar.tsx
// component=Calendar

import figma from "figma";

export default {
  example: figma.code`<Calendar mode="single" defaultMonth={new Date(2026, 11, 1)} selected={new Date(2026, 11, 5)} />`,
  id: "mydevstudio-v2-calendar",
  imports: ['import { Calendar } from "@shared/ui-v2/calendar";'],
};
