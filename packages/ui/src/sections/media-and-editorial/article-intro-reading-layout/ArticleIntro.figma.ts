// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2233-2110
// source=packages/ui/src/sections/media-and-editorial/article-intro-reading-layout/ArticleIntro.tsx
// component=ArticleIntro

import figma from "figma";

const instance = figma.selectedInstance;
const facts = [
  "Detail fact / Written by",
  "Detail fact / Published",
  "Detail fact / Reading time",
].flatMap((name, index) => {
  const fact = instance.findInstance(name);
  if (fact.type !== "INSTANCE") return [];
  return [
    { id: `fact-${index + 1}`, label: fact.getString("Label"), value: fact.getString("Value") },
  ];
});
const props = {
  metadata: facts,
  summary: instance.getString("Summary"),
  title: instance.getString("Title"),
  topic: instance.getString("Topic"),
};

export default {
  example: figma.code`<ArticleIntro {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-section-article-intro-reading-layout",
  imports: ['import { ArticleIntro } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
