// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6424
// source=packages/ui/src/sections/portfolio-and-resume/languages/Languages.tsx
// component=Languages

import figma from "figma";

const instance = figma.selectedInstance;

function text(name: string) {
  const layer = instance.findText(name);
  return layer?.type === "TEXT" ? layer.textContent : "";
}

const languages = [
  ["Turkish", "Native"],
  ["English", "Fluent"],
  ["Spanish", "Intermediate"],
].map(([name, level], index) => {
  // Desktop uses linked language items. Tablet and phone use named text layers.
  const item = instance.findInstance(name);
  return {
    id: `language-${index + 1}`,
    language: item?.type === "INSTANCE" ? item.getString("Language") : text(name),
    proficiency: item?.type === "INSTANCE" ? item.getString("Level") : text(level),
  };
});

export default {
  example: figma.code`<Languages title={${JSON.stringify(text("Languages"))}} languages={${JSON.stringify(languages, null, 2)}} />`,
  id: "mydevstudio-built-in-languages-section",
  imports: ['import { Languages } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
