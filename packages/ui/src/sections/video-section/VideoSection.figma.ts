// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6746
// source=packages/ui/src/sections/video-section/VideoSection.tsx
// component=VideoSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A poster series about finding patterns in noise.",
      id: "video-1",
      imageUrl: "/examples/signal-cover.svg",
      title: "Sample reel",
      url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
  ],
  options: {
    columns: 1,
    description: "A video preview with playback controls.",
  },
  renderer: "cards",
  sectionType: "video",
  title: "Studio motion reel",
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
  id: `custom-video-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<VideoSection section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-video-section",
  imports: ['import { VideoSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
