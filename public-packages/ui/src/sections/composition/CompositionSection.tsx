import Image from "next/image";
import { useId } from "react";

import { Button } from "../../actions/button";
import { Section, type SectionLayout } from "../../section/section";
import { cn } from "../../styles/cn";
import {
  GalleryContent,
  GalleryCover,
  type GalleryData,
  type GalleryPhoto,
} from "./GalleryContent";
import { centeredListVariants, ListContent, type ListData } from "./ListContent";
import { MenuContent, type MenuData } from "./MenuContent";

/** Links and media have already been resolved by the host. */
export type CompositionContent =
  | { kind: "cta"; label: string; href?: string }
  | {
      kind: "hero";
      body?: string;
      image?: { alt: string; src?: string };
      gallery?: { id: string; photos: readonly GalleryPhoto[] };
    }
  | ({ kind: "list" } & ListData)
  | ({ kind: "gallery" } & GalleryData)
  | { kind: "text"; body?: string; menu?: MenuData; language?: string };

export type CompositionSectionProps = {
  section: CompositionContent;
  heading?: string;
  heroHeading?: boolean;
  padding?: string;
  width: SectionLayout;
  surface: "plain" | "muted" | "card";
  variant: string;
};
const bodyText = "whitespace-pre-wrap wrap-anywhere leading-relaxed";

function sectionBody(section: CompositionContent, variant: string) {
  switch (section.kind) {
    case "cta":
      return section.href ? (
        <Button
          className="h-auto max-w-full whitespace-normal wrap-break-word py-s"
          href={section.href}
          variant={variant === "link" ? "link" : "default"}
        >
          {section.label}
        </Button>
      ) : null;
    case "hero": {
      const { body, image, gallery } = section;
      const photo = gallery?.photos.find(({ id }) => id === gallery.id);
      return (
        <div className="grid gap-md">
          {body && <p className={cn(bodyText, "text-lg")}>{body}</p>}
          {gallery && photo ? (
            <GalleryCover photo={photo} photos={gallery.photos} />
          ) : (
            image && (
              <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                {image.src && (
                  <Image
                    alt={image.alt}
                    className="absolute inset-0 size-full object-cover"
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    src={image.src}
                    unoptimized
                  />
                )}
              </div>
            )
          )}
        </div>
      );
    }
    case "list":
      return <ListContent section={section} variant={variant} />;
    case "gallery":
      return <GalleryContent {...section} variant={variant} />;
    case "text":
      return section.body || section.menu ? (
        <div className="grid gap-md">
          {section.body && <p className={bodyText}>{section.body}</p>}
          {section.menu && <MenuContent language={section.language} menu={section.menu} />}
        </div>
      ) : null;
  }
}

export function CompositionSection({
  section,
  variant,
  width,
  surface,
  heading,
  heroHeading,
  padding,
}: CompositionSectionProps) {
  const headingId = useId();
  const Heading = heroHeading ? "h1" : "h2";
  const body = sectionBody(section, variant);
  if (!heading && !body) return null;
  return (
    <Section
      aria-labelledby={heading ? headingId : undefined}
      className={cn(
        "my-0 grid min-w-0 gap-lg p-0 @min-[64rem]:gap-xl",
        width === "reading" && "mx-auto w-full max-w-prose",
        width === "bleed" &&
          surface !== "card" &&
          "px-md py-(--spacing-2xl) @min-[64rem]:px-xl @min-[64rem]:py-(--spacing-3xl)",
        surface === "muted" && "bg-muted",
        surface === "card" && "rounded-xl border border-border bg-card p-md @min-[64rem]:p-lg",
        ((section.kind === "hero" && variant === "centered") ||
          (section.kind === "list" && centeredListVariants.has(variant))) &&
          "text-center",
      )}
      data-section-layout={variant}
      data-section-surface={surface}
      data-section-type={section.kind}
      data-section-width={width}
      header={
        heading && (
          <Heading
            className="wrap-break-word text-2xl font-semibold tracking-tight @min-[40rem]:text-3xl"
            id={headingId}
          >
            {heading}
          </Heading>
        )
      }
      layout={width}
      style={{ padding }}
    >
      {body}
    </Section>
  );
}
