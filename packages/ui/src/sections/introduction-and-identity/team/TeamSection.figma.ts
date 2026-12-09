// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5420
// source=packages/ui/src/sections/introduction-and-identity/team/TeamSection.tsx
// component=TeamSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Design and prototyping.",
      id: "team-1",
      title: "Alex Morgan",
      url: "",
      value: "Design lead",
    },
    {
      body: "Interviews and usability testing.",
      id: "team-2",
      title: "Sam Rivera",
      url: "",
      value: "Research lead",
    },
  ],
  options: {
    columns: 3,
    description: "The people behind the Atlas project.",
  },
  renderer: "cards",
  sectionType: "team",
  title: "Meet the team",
  visible: true,
};

const layers = instance.findLayers(
  (layer) =>
    layer.type === "INSTANCE" &&
    (layer.name === "Team / Member portrait card" ||
      layer.name === "OPUS / REVIEW / Team / Member portrait card"),
);
const items = fixture.items.map((item, index) => {
  const layer = layers[index];
  return layer?.type === "INSTANCE"
    ? {
        ...item,
        body: layer.getString("Bio") || item.body,
        title: layer.getString("Name") || item.title,
        value: layer.getString("Role") || item.value,
      }
    : item;
});

const section = {
  ...fixture,
  id: `custom-team-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Team section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-team-section",
  imports: ['import { Team } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
