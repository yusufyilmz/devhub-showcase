import {
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { sectionContent } from "./section-content";

const id = () => crypto.randomUUID();

function preset(
  kind: string,
  values: Omit<PageForgeSectionDraft["document"], "kind" | "schemaVersion">,
) {
  const draft = pageForgeSectionDraftSchema.parse({
    document: {
      ...values,
      kind: "composition",
      name: kind,
      preset: { key: kind.toLowerCase().replaceAll(" ", "-"), version: 1 },
      schemaVersion: 2,
    },
    id: id(),
  });
  return { draft, kind, subtitle: `Sample · ${values.header?.title}` };
}

// Use a single absolute instant. Reopening or copying an event never restarts it.
export function timeLayouts(_assets: PageForgeAsset[]) {
  const { timeline } = sectionContent((name) => name);
  return [
    preset("Countdown hero", {
      alignment: "center",
      background: { effect: "aurora", surface: "muted" },
      content: [
        {
          body: "Join the live demonstration from Madrid.",
          countdown: {
            completion: "The demonstration has started.",
            target: "2030-04-23T17:00:00Z",
            timeZone: "Europe/Madrid",
          },
          id: id(),
          kind: "text",
        },
      ],
      header: {
        eyebrow: "Product launch",
        level: 1,
        title: "A reading lamp that knows when to stop.",
        variant: "display",
      },
    }),
    preset("Current milestone", {
      content: [
        {
          children: timeline.items.map(({ title, period, body }, index) => ({
            body,
            card: { interaction: "static", type: "outline" },
            current: index === 1,
            description: period,
            id: id(),
            kind: "card",
            title,
          })),
          collection: "timeline",
          id: id(),
          kind: "group",
          layout: "stack",
        },
      ],
      header: { description: timeline.description, title: timeline.title },
    }),
  ];
}
