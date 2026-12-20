import styles from "./playground.module.css";

import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";

import { renderSectionBody } from "@internal/pageforge/sections";
import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@mydevstudio/ui/accordion";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { ContentGroup } from "@mydevstudio/ui/content-group";
import { Gallery, GalleryItem } from "@mydevstudio/ui/gallery";
import { Media } from "@mydevstudio/ui/media";
import { Section } from "@mydevstudio/ui/section";
import { SectionBackground } from "@mydevstudio/ui/section-background";
import { SectionContent } from "@mydevstudio/ui/section-content";
import { SectionFooter } from "@mydevstudio/ui/section-footer";
import { SectionHeader } from "@mydevstudio/ui/section-header";
import { ContentTabs } from "@mydevstudio/ui/tabs";
import { ThemeScope } from "@mydevstudio/ui/theme-scope";

import { blockFields, headingFields, regionFields } from "./copyFields";
import { artwork } from "./fixtures";
import { EditableImage } from "./ImageEditor";
import { InlineText, type Picking } from "./InlineText";
import { type CardNode, partLabel } from "./parts";

const gaps = {
  8: "var(--spacing-s)",
  16: "var(--spacing-md)",
  24: "var(--spacing-lg)",
  32: "var(--spacing-xl)",
};

function ExampleAction({ label, menu = false }: { label: string; menu?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        variant={menu ? "outline" : "primary"}
      >
        {label}
      </Button>
      {open && (
        <p className="mt-sm text-sm">
          {menu
            ? "Tonight’s menu · Roast squash, garden herbs and lemon tart."
            : "Email hello@olive.example with your date and party size."}
        </p>
      )}
    </div>
  );
}

function Target({
  picking,
  id,
  label,
  children,
}: {
  picking?: Picking;
  id: string;
  label: string;
  children: ReactNode;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const selected = picking?.active === id;
  useLayoutEffect(() => {
    const target = button.current;
    if (!selected || !target) return;
    // Keep the selected card visible above the simple editor's floating panel.
    // The full editor puts its phone inspector below the page, so leave it in view.
    if (target.closest('[data-simple="true"]') || !window.matchMedia("(max-width: 760px)").matches)
      target.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selected]);
  if (!picking) return children;
  return (
    <div className={styles.part}>
      <div className={styles.partBody}>{children}</div>
      <button
        aria-label={`Edit ${label}`}
        aria-pressed={selected}
        className={styles.hotspot}
        onClick={() => picking.choose(id)}
        ref={button}
        type="button"
      />
    </div>
  );
}

function CardPreview({ node, picking }: { node: CardNode; picking?: Picking }) {
  const { theme, fontStyle, type, accent } = node.card ?? {};
  const [title, subtitle, body] = blockFields(node);
  const card = (
    <Card
      accent={accent ?? (theme?.brand ? "top" : "off")}
      className="h-full"
      description={subtitle.value && <InlineText field={subtitle} picking={picking} />}
      style={{ fontStyle }}
      title={<InlineText field={title} picking={picking} />}
      type={type}
    >
      {body.value && (
        <p className="text-sm">
          <InlineText field={body} picking={picking} />
        </p>
      )}
    </Card>
  );
  if (!theme) return card;
  return (
    <ThemeScope
      appearance={{ font: theme.font }}
      brand={theme.brand}
      className={styles.cardTheme}
      mode={theme.mode === "system" ? undefined : theme.mode}
    >
      {card}
    </ThemeScope>
  );
}

function BlockBody({ node, picking }: { node: PageForgeSectionNode; picking?: Picking }) {
  const fields = blockFields(node);
  switch (node.kind) {
    case "text":
      return (
        <div>
          {node.heading && (
            <h3 className="text-base font-semibold">
              <InlineText field={fields[0]} picking={picking} />
            </h3>
          )}
          <p className="text-sm">
            <InlineText field={fields[1]} picking={picking} />
          </p>
        </div>
      );
    case "card":
    case "service":
      return <CardPreview node={node} picking={picking} />;
    case "faq":
      if (node.layout === "tabs")
        return (
          <ContentTabs
            items={node.items.map((item, index) => ({
              content: <InlineText field={fields[index * 2 + 1]} picking={picking} />,
              id: item.id,
              title: item.question,
            }))}
            label="Questions"
          />
        );
      if (picking)
        return (
          <div className="grid gap-md">
            {node.items.map((item, i) => (
              <div className="grid gap-s" key={item.id}>
                <p className="font-semibold">
                  <InlineText field={fields[i * 2]} picking={picking} />
                </p>
                <p className="text-sm">
                  <InlineText field={fields[i * 2 + 1]} picking={picking} />
                </p>
              </div>
            ))}
          </div>
        );
      return (
        <Accordion type="multiple">
          {node.items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      );
    case "gallery":
      return (
        <Gallery
          layout={
            node.layout === "featured" ? "mosaic" : node.layout === "carousel" ? "carousel" : "grid"
          }
        >
          {node.images.map((image, i) => (
            <GalleryItem
              key={image.id}
              size={node.layout === "featured" && i === 0 ? "feature" : "tile"}
              title={image.caption && <InlineText field={fields[i * 2]} picking={picking} />}
            >
              <EditableImage image={image} picking={picking} />
            </GalleryItem>
          ))}
        </Gallery>
      );
    case "media":
      return (
        <Media caption={node.media.caption}>
          <EditableImage image={{ ...node.media, id: node.id }} picking={picking} standalone />
        </Media>
      );
    case "links":
      return node.items.map((item, i) =>
        picking ? (
          <InlineText action="primary" field={fields[i]} key={item.id} picking={picking} />
        ) : (
          <ExampleAction key={item.id} label={item.label} />
        ),
      );
    default:
      return null;
  }
}

export function SectionPreview({
  section,
  picking,
}: {
  section: PageForgeSectionDraft;
  picking?: Picking;
}) {
  const { background, cover, header, content, footer } = section.document;
  const info = headingFields(section.document);
  const [support, ...actions] = regionFields(section.document, "footer");
  const titleId = useId();
  const body = renderSectionBody(content, {
    block: (node) => (
      <Target id={node.id} key={node.id} label={partLabel(node)} picking={picking}>
        <BlockBody node={node} picking={picking} />
      </Target>
    ),
    group: (node, children) => (
      <ContentGroup
        data-small={node.smallScreens ?? "stack"}
        key={node.id}
        layout={node.layout}
        style={{ gap: gaps[node.gap ?? 24], textAlign: node.alignment }}
      >
        {children}
      </ContentGroup>
    ),
  });
  return (
    <Section
      aria-labelledby={header?.title && header.enabled !== false ? titleId : undefined}
      background={
        background?.effect &&
        background.effect !== "none" && (
          <SectionBackground className="h-full" effect={background.effect} />
        )
      }
      cover={
        cover?.enabled && (
          <Target id="cover" label="section cover" picking={picking}>
            <Media
              data-aspect={cover.aspect ?? "3:2"}
              data-crop={cover.crop ?? "fill"}
              imageUrl={artwork[cover.assetId]}
              title={cover.alt}
            />
          </Target>
        )
      }
      footer={
        footer &&
        footer.enabled !== false && (
          <Target id="footer" label="section footer" picking={picking}>
            <SectionFooter
              actions={
                footer.actions && (
                  <div className="flex flex-wrap gap-sm">
                    {footer.actions
                      .filter((a) => a.kind === "studio-button")
                      .map((action, i) =>
                        picking ? (
                          <InlineText
                            action={i === 0 ? "primary" : "outline"}
                            field={actions[i]}
                            key={action.id}
                            picking={picking}
                          />
                        ) : (
                          "label" in action && (
                            <ExampleAction
                              key={action.id}
                              label={action.label}
                              menu={
                                action.destination.type === "anchor" &&
                                action.destination.anchor === "menu"
                              }
                            />
                          )
                        ),
                      )}
                  </div>
                )
              }
              layout={footer.layout ?? "stacked"}
              showDivider={footer.showDivider}
              supportingText={
                footer.supportingText && <InlineText field={support} picking={picking} />
              }
            />
          </Target>
        )
      }
      header={
        header?.title &&
        header.enabled !== false && (
          <Target id="header" label="section header" picking={picking}>
            <SectionHeader
              description={
                header.description && <InlineText field={info.description} picking={picking} />
              }
              eyebrow={header.eyebrow && <InlineText field={info.eyebrow} picking={picking} />}
              id={titleId}
              level={header.level ?? 2}
              textEffect={header.textEffect}
              title={<InlineText field={info.title} picking={picking} />}
              variant={header.variant}
            />
          </Target>
        )
      }
      layout="compact"
    >
      {body.length > 0 && <SectionContent>{body}</SectionContent>}
    </Section>
  );
}
