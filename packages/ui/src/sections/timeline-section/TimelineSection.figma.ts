// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8188
// source=packages/ui/src/sections/timeline-section/TimelineSection.tsx
// component=TimelineSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Interviewed researchers and librarians.",
      id: "timeline-1",
      period: "January 2026",
      title: "Discovery",
      url: "",
    },
    {
      body: "Tested search and filters with participants.",
      id: "timeline-2",
      period: "March 2026",
      title: "Prototype",
      url: "",
    },
    {
      body: "Published the first collection of reports.",
      id: "timeline-3",
      period: "June 2026",
      title: "Launch",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "The Atlas archive from kickoff to launch.",
  },
  renderer: "timeline",
  sectionType: "timeline",
  title: "Project milestones",
  visible: true,
};

const layers = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "OPUS / REVIEW / Timeline / Milestone",
);
const items = fixture.items.map((item, index) => {
  const layer = layers[index];
  return layer?.type === "INSTANCE"
    ? {
        ...item,
        body: layer.getString("Body") || item.body,
        period: layer.getString("Period") || item.period,
        title: layer.getString("Milestone") || item.title,
      }
    : item;
});

const section = {
  ...fixture,
  id: `custom-timeline-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<TimelineSection section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-timeline-section",
  imports: ['import { TimelineSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
