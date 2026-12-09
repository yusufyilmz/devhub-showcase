// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-9194
// source=packages/ui/src/sections/portfolio-and-resume/timeline/TimelineLayouts.tsx
// component=TimelineLayouts

import figma from "figma";

const instance = figma.selectedInstance;
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });
function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : "";
}
const layout = instance.getEnum("Layout", {
  Publications: "publications",
  "Release notes": "release-notes",
});
const publication = layout === "publications";
const rows = publication
  ? [
      {
        detail: "Journal of Sample Urban Studies, 14(2), 201–224",
        id: "publications-1",
        period: "2025",
        title: "Where the water waits: informal drainage practices in three harbour neighbourhoods",
      },
      {
        detail: "Proceedings of the Sample Conference on Resilient Cities",
        id: "publications-2",
        period: "2024",
        title: "Low-cost water-level sensing for street-scale decisions",
      },
      {
        detail: "Sample Review of Planning, 9(1), 33–51",
        id: "publications-3",
        period: "2022",
        title: "Listening before modelling: residents as sources in flood mapping",
      },
    ]
  : [
      {
        detail: "Sample · November",
        id: "release-notes-1",
        period: "v0.4.0",
        title: "Retry with back-off",
      },
      {
        detail: "Sample · September",
        id: "release-notes-2",
        period: "v0.3.1",
        title: "Fixes a lost job on restart",
      },
      {
        detail: "Sample · July",
        id: "release-notes-3",
        period: "v0.3.0",
        title: "Scheduled jobs",
      },
    ];
const entries = rows.map((row, index) => ({
  detail: text(row.detail),
  id: row.id,
  period: text(row.period),
  title: text(row.title),
  ...(publication
    ? {
        linkLabels: text("PDF · Data · Cite", index)
          .split("·")
          .map((label) => label.trim()),
      }
    : {}),
}));
const title = text(publication ? "Selected publications" : "Releases");
const generated = JSON.stringify(entries, null, 2);

export default {
  example: figma.code`<TimelineLayouts layout="${layout}" title={${JSON.stringify(title)}} entries={${generated}${publication ? ".map(({linkLabels, ...row}) => ({...row, links: linkLabels.map((label, index) => ({ id: String(index), label, href: publicationUrls[row.id][index] }))}))" : ""}} />`,
  id: "mydevstudio-catalog-timeline-layouts",
  imports: ['import { TimelineLayouts } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
