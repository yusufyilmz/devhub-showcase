// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2013-1006
// source=packages/ui/src/sections/education-and-learning/programs/ProgramsArtwork.tsx
// component=Artwork

import figma from "figma";

const instance = figma.selectedInstance;
const illustration = instance.getEnum("Illustration", {
  "Field window": "field-window",
  "Grove vase": "grove-vase",
  "Home house": "home-house",
});
const crop = instance.getEnum("Crop", { Phone: "phone", Wide: "wide" });

export default {
  example: figma.code`<Artwork illustration="${illustration}" crop="${crop}" />`,
  id: "mydevstudio-sections-programs-artwork",
  imports: ['import { Artwork } from "@shared/ui/sections/education-and-learning";'],
  metadata: { nestable: true },
};
