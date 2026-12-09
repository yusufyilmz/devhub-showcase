// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6792
// source=packages/ui/src/sections/media-and-editorial/video/youtube-section/YouTubeSection.tsx
// component=YouTubeSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Experiments in shape, rhythm, and balance.",
      id: "youtube-1",
      imageUrl: "/examples/form-study.svg",
      title: "Example film",
      url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    },
  ],
  options: {
    columns: 1,
    description: "The player loads after the viewer chooses to connect to YouTube.",
  },
  renderer: "cards",
  sectionType: "youtube",
  title: "Selected video",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    title: instance.getString("Item 1 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-youtube-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<YouTube section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-youtube-section",
  imports: ['import { YouTube } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
