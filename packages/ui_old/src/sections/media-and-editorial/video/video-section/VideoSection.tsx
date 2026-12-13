import { cn } from "cn";

import { ItemCollections } from "../../../../display/collection-view/ItemCollections";
import { NativeCoverVideo } from "../../../../display/media/NativeCoverVideo";
import { isNativeVideoSource } from "../../../../display/media/section-image";
import { SectionHeading } from "../../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../../section/section-frame";
import type { SectionProps } from "../../../types";

function FeaturedVideoReel({
  item,
  language,
}: {
  item: SectionProps["section"]["items"][number];
  language?: SectionProps["language"];
}) {
  return (
    <figure className="m-0 min-w-0 rounded-2xl bg-card p-xs">
      <NativeCoverVideo
        captions={
          item.captionsUrl
            ? { label: "Captions", language: language ?? "en", src: item.captionsUrl }
            : undefined
        }
        className="relative aspect-video min-w-0 overflow-hidden rounded-xl bg-muted [&>button]:size-14 @min-[48rem]:[&>button]:size-24"
        key={item.url}
        poster={item.imageUrl ? { alt: item.title, src: item.imageUrl } : undefined}
        src={item.url}
        title={item.title}
      />
      <figcaption className="px-s pt-xs text-end font-mono text-xs text-muted-foreground">
        {item.title}
        {item.body && <span className="sr-only">. {item.body}</span>}
      </figcaption>
    </figure>
  );
}

export function VideoSection(props: SectionProps & { layout?: "featured-reel" }) {
  const { language, layout, section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  const [item] = section.items;
  const reel =
    layout === "featured-reel" &&
    section.items.length === 1 &&
    item &&
    isNativeVideoSource(item.url)
      ? item
      : undefined;
  const headingPresentation = reel ? ({ layout: "responsive", variant: "display" } as const) : {};

  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        reel && "@container",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          {...headingPresentation}
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      layout={reel ? layout : undefined}
      sectionType="video"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        {reel ? (
          <FeaturedVideoReel item={reel} language={language} />
        ) : (
          <ItemCollections {...props} video />
        )}
      </div>
    </SectionFrame>
  );
}
