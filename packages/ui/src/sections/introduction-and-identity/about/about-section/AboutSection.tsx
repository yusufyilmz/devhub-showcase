import "./about-section.css";

import { cn } from "cn";

import { ItemCollections } from "../../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../../display/collection-view/ItemContent";
import { ItemMedia } from "../../../../display/media/ItemMedia";
import { SectionHeading } from "../../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../../section/section-frame";
import type { SectionProps } from "../../../types";

export function AboutSection(props: SectionProps) {
  const { section } = props;
  const { description, layout } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description)) return null;
  if (layout !== "about-editorial" && layout !== "about-field-notes") {
    return <AboutCollectionLayout {...props} />;
  }
  const [lead] = section.items;
  if (layout === "about-editorial" && !lead?.imageUrl) return <AboutTextProfile {...props} />;
  return (
    <AboutIdentityLayout
      {...props}
      layout={layout}
      visual={layout === "about-editorial" ? lead : undefined}
    />
  );
}

function AboutIdentityLayout({
  language,
  layout,
  section,
  visual,
}: SectionProps & { layout: "about-editorial" | "about-field-notes"; visual?: AboutItem }) {
  const headingId = `${section.id}-heading`;
  const { description } = section.options ?? {};
  const fieldNotes = layout === "about-field-notes";
  const title = fieldNotes ? section.title : (description ?? section.title);
  const eyebrow = fieldNotes ? description : description && section.title;

  return (
    <SectionFrame
      className="about-identity-section scroll-mt-24 wrap-anywhere"
      context="composed"
      id={section.id}
      labelledBy={headingId}
      layout={layout}
      sectionType="about"
    >
      <div className="about-identity-intro" data-has-visual={visual ? "true" : undefined}>
        <SectionHeading eyebrow={eyebrow} id={headingId} level={2} title={title} />
        {visual && <AboutFeaturedWork item={visual} language={language} />}
      </div>
      <AboutIdentityNotes
        fieldNotes={fieldNotes}
        items={section.items}
        language={language}
        visual={visual}
      />
    </SectionFrame>
  );
}

function AboutTextProfile({ language, section }: SectionProps) {
  const [lead, ...details] = section.items;
  const headingId = `${section.id}-heading`;
  return (
    <SectionFrame
      className="@container scroll-mt-24 border-y border-border/70"
      context="composed"
      id={section.id}
      labelledBy={headingId}
      layout="about-editorial"
      sectionType="about"
    >
      <div className="grid min-w-0 gap-xl @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SectionHeading
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
        />
        <div className="grid min-w-0 content-start gap-lg wrap-anywhere">
          {lead && (
            <article className="grid min-w-0 gap-sm leading-relaxed text-muted-foreground">
              <h3 className="text-xl font-semibold tracking-tight text-foreground">{lead.title}</h3>
              <ItemContent item={lead} language={language} />
            </article>
          )}
          {details.length > 0 && (
            <ul className="grid min-w-0 list-none gap-md border-t border-border/70 p-0 pt-md @lg:grid-cols-2">
              {details.map((item) => (
                <li
                  className="grid min-w-0 content-start gap-xs text-sm leading-relaxed text-muted-foreground"
                  key={item.id}
                >
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <ItemContent item={item} language={language} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </SectionFrame>
  );
}

function AboutCollectionLayout(props: SectionProps) {
  const { section } = props;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      sectionType="about"
      width="contained"
    >
      <div className={sectionFrameProseClassName}>
        <ItemCollections {...props} />
      </div>
    </SectionFrame>
  );
}

type AboutItem = SectionProps["section"]["items"][number];

function AboutFeaturedWork({
  item,
  language,
}: {
  item: AboutItem;
  language?: SectionProps["language"];
}) {
  return (
    <figure className="about-identity-visual">
      <ItemMedia item={item} language={language} video={false} />
      {item.value && <figcaption className="about-identity-label">{item.value}</figcaption>}
    </figure>
  );
}

function AboutIdentityNotes({
  fieldNotes,
  items,
  language,
  visual,
}: {
  fieldNotes: boolean;
  items: AboutItem[];
  language?: SectionProps["language"];
  visual?: AboutItem;
}) {
  if (!items.length) return null;
  return (
    // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
    <ol className="about-identity-notes" role="list">
      {items.map((item, index) => (
        <li className="about-identity-note" key={item.id}>
          <div className="grid min-w-0 content-start gap-xs">
            {fieldNotes && (
              <span className="about-identity-label">
                {String(index + 1).padStart(2, "0")}
                {item.period ? ` / ${item.period}` : null}
              </span>
            )}
            <h3 className="text-xl font-semibold tracking-tight text-foreground">{item.title}</h3>
          </div>
          <div className="about-identity-note-body">
            <ItemContent
              hideMedia={item === visual}
              item={{
                ...item,
                period: fieldNotes ? undefined : item.period,
                value: item === visual ? undefined : item.value,
              }}
              language={language}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
