// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4452
// source=packages/ui/src/sections/jobs-and-career/job-tracker/JobTracker.tsx
// component=JobTracker

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("Section heading");
const chips = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Chip",
);
const cards = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Card",
);

function layerText(name: string) {
  const text = instance.findText(name);
  return text?.type === "TEXT" ? text.textContent : "";
}

function chipLabel(index: number) {
  const chip = chips[index];
  return chip?.type === "INSTANCE" ? chip.getString("Label") : "";
}

const lanes = [
  ["Saved", "saved"],
  ["Applied", "applied"],
  ["Interview", "interview"],
].map(([label, status], index) => {
  const card = cards[index];
  return {
    jobs:
      card?.type === "INSTANCE"
        ? [
            {
              company: card.getBoolean("Show description") ? card.getString("Description") : "",
              id: status,
              title: card.getString("Title"),
            },
          ]
        : [],
    label: layerText(label),
    status,
  };
});

const props = {
  description:
    heading?.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : undefined,
  eyebrow:
    heading?.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : undefined,
  lanes,
  title: heading?.type === "INSTANCE" ? heading.getString("title") : "",
  view: {
    label: layerText("View"),
    privateTracker: chipLabel(0),
    publishedListings: chipLabel(1),
  },
};

export default {
  example: figma.code`<JobTracker {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-job-tracker",
  imports: ['import { JobTracker } from "@shared/ui/sections/jobs-and-career";'],
  metadata: { nestable: true },
};
