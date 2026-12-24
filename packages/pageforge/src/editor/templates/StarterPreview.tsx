"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

import { pageForgePageContentSchema } from "@internal/types";

import { type PageForgeLookId, pageForgeLookAppearance } from "../../catalog/templates/looks";
import type { PageForgeStarter } from "../../catalog/templates/templates";
import { PageForgePageComposition } from "../../renderer/PageComposition";

/** The first heading of a starter, which names the design on its card. */
export function starterHeadline(starter: PageForgeStarter) {
  const doc = starter.pages[0]?.sections[0]?.document;
  return (doc && "heading" in doc && doc.heading) || starter.label;
}

const designWidth = { desktop: 1200, phone: 390 } as const;

function useFitScale(ref: RefObject<HTMLDivElement | null>, width: number) {
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const update = () => {
      if (element.clientWidth) setScale(element.clientWidth / width);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, width]);
  return scale;
}

/**
 * The first page of a starter, drawn by the PageForge renderer in the starter's own colours
 * (or the chosen look). The page is inert and hidden from assistive technology; the card or
 * screen around it provides the link and the name.
 */
export function StarterPreview({
  device = "desktop",
  look,
  size = "card",
  starter,
}: {
  starter: PageForgeStarter;
  device?: keyof typeof designWidth;
  look?: PageForgeLookId;
  size?: "card" | "large";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const width = designWidth[device];
  const scale = useFitScale(ref, width);
  const home = starter.pages[0];
  if (!home) return null;
  const content = pageForgePageContentSchema.parse({
    document: home.document,
    sections: home.sections,
  });
  const appearance = look ? pageForgeLookAppearance(look) : undefined;
  return (
    <div
      aria-hidden="true"
      className="relative w-full min-w-0 overflow-hidden rounded-lg border border-border bg-background"
      data-device={device}
      data-starter-preview={size}
      ref={ref}
      style={{ height: size === "large" ? (device === "phone" ? 640 : 480) : 200 }}
    >
      <div inert style={{ transform: `scale(${scale})`, transformOrigin: "top left", width }}>
        <PageForgePageComposition
          content={content}
          embedded
          hrefForPage={() => undefined}
          mediaPlaceholders
          navigationLabels={{ [home.id]: home.document.title }}
          pageId={home.id}
          settings={{
            appearance,
            homePageId: home.id,
            navigation: [home.id],
            schemaVersion: 1,
            theme: "light",
            title: starter.label,
          }}
        />
      </div>
    </div>
  );
}
