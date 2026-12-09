import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { safeLink } from "@shared/utils";

import { Card } from "../../../cards";
import { isSectionImage } from "../../../display/media/section-image";

const artwork = new URL("../artwork/atlas.png?no-inline", import.meta.url).href;

const sizes = {
  feature: { card: "max-w-[46rem]", image: "aspect-[710/536]" },
  phone: { card: "max-w-[335px]", image: "aspect-[309/176]" },
  tile: { card: "max-w-[14.5rem]", image: "aspect-[206/142]" },
  wide: { card: "max-w-[30.5rem]", image: "aspect-[462/273]" },
};

export type GalleryArtworkProps = {
  alt?: string;
  className?: string;
  href?: string;
  index: string;
  size?: keyof typeof sizes;
  src?: string;
  state?: "default" | "hover" | "focus";
  title: string;
};

export function GalleryArtwork({
  alt = "",
  className,
  href,
  index,
  size = "feature",
  src = artwork,
  state = "default",
  title,
}: GalleryArtworkProps) {
  const link = href && (safeLink(href) || /^\/(?![\\/])/.test(href));
  const highlighted = state !== "default";
  const Tag = link ? "a" : "div";

  return (
    <Card
      asChild
      className={cn(
        "group/gallery-artwork grid w-full min-w-0 gap-md rounded-2xl p-sm text-start shadow-sm",
        sizes[size].card,
        link &&
          "hover:border-primary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
        highlighted && "border-primary",
        state === "focus" && "ring-2 ring-primary",
        className,
      )}
      interaction="static"
      layout="plain"
      surface="portfolio"
    >
      <Tag href={link ? href : undefined}>
        <div className={cn("overflow-hidden rounded-2xl bg-muted", sizes[size].image)}>
          {isSectionImage(src) && (
            // biome-ignore lint/performance/noImgElement: This card renders a consumer-provided source without a Next.js dependency.
            <img alt={alt} className="block size-full object-cover" loading="lazy" src={src} />
          )}
        </div>
        <div className="flex items-center gap-sm px-s py-xs">
          <div className="grid min-w-0 flex-1 gap-xs wrap-anywhere">
            <p className="m-0 text-xl leading-[1.3] font-semibold tracking-tight">{title}</p>
            <p className="m-0 font-mono text-xs font-medium tracking-widest text-muted-foreground">
              {index}
            </p>
          </div>
          {size !== "tile" && (
            <span
              aria-hidden="true"
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full bg-muted group-hover/gallery-artwork:bg-primary group-hover/gallery-artwork:text-primary-foreground group-focus-visible/gallery-artwork:bg-primary group-focus-visible/gallery-artwork:text-primary-foreground",
                highlighted && "bg-primary text-primary-foreground",
              )}
            >
              <ArrowUpRight size={16} />
            </span>
          )}
        </div>
      </Tag>
    </Card>
  );
}
