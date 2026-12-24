import { type PageForgeAsset, pageForgeSectionDraftSchema } from "@internal/types/page";

import { sectionContent } from "./section-content";

export function motionLayouts(assets: PageForgeAsset[]) {
  const { hero } = sectionContent((name) => name);
  const poster = assets.find((asset) => asset.status === "approved");

  function preset(kind: string, media: "video" | "gif") {
    const draft = pageForgeSectionDraftSchema.parse({
      document: {
        alignment: "center",
        background: {
          motionMedia: { ...(poster && { assetId: poster.id }), kind: media },
          surface: "default",
        },
        content: [],
        header: {
          description: hero.description,
          level: 1,
          title: hero.title,
          variant: "display",
        },
        kind: "composition",
        name: kind,
        preset: { key: `${media}-hero`, version: 1 },
        schemaVersion: 2,
        width: "full",
      },
      id: crypto.randomUUID(),
    });
    return { draft, kind, subtitle: `Sample · ${hero.title}` };
  }

  return [preset("Video hero", "video"), preset("GIF hero", "gif")];
}
