import { cn } from "cn";

import { Card } from "../../cards";
import { ItemCollections } from "../../display/collection-view/ItemCollections";
import { ItemContent } from "../../display/collection-view/ItemContent";
import { ItemMedia } from "../../display/media/ItemMedia";
import { Separator } from "../../layout/separator";
import { SectionHeading } from "../../typography/section-heading/SectionHeading";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";

export function CustomSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (
    section.options?.layout === "custom-notebook" ||
    section.options?.layout === "custom-specimen-board"
  ) {
    return <NotebookSection {...props} />;
  }
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(section.composition ?? "custom", "custom", "list")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="custom"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <ItemCollections {...props} />
    </section>
  );
}

function NotebookSection({ language, section }: SectionProps) {
  const layout = section.options?.layout;
  const specimenBoard = layout === "custom-specimen-board";
  const headingId = `${section.id}-heading`;
  return (
    <section
      aria-labelledby={headingId}
      className="@container min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl data-[alignment=center]:text-center data-[alignment=right]:text-end data-[alignment=center]:[&_.section-frame-heading_p]:mx-auto data-[alignment=right]:[&_.section-frame-heading_p]:ms-auto"
      data-alignment={section.options?.alignment ?? "left"}
      data-section-layout={layout}
      data-section-type="custom"
      id={section.id}
    >
      <div
        className={cn(
          "grid min-w-0 gap-lg",
          !specimenBoard &&
            "@min-[56rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @min-[56rem]:gap-xl",
        )}
      >
        <SectionHeading
          className="[&_[data-heading-variant]]:font-serif [&_[data-heading-variant]]:font-normal @min-[40rem]:[&_[data-heading-variant]]:text-[3.25rem]"
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
          variant="display-sm"
        />
        <div className={cn("grid min-w-0 gap-md", specimenBoard && "@min-[34rem]:grid-cols-2")}>
          {section.items.map((item) => (
            <NotebookItem
              item={item}
              key={item.id}
              language={language}
              specimenBoard={specimenBoard}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function NotebookItem({
  item,
  language,
  specimenBoard,
}: {
  item: SectionProps["section"]["items"][number];
  language?: SectionProps["language"];
  specimenBoard: boolean;
}) {
  const content = (
    <div className="grid min-w-0 gap-xs wrap-anywhere [&_a]:underline [&_pre]:overflow-x-auto">
      <h3 className="text-xl font-semibold tracking-tight @min-[64rem]:text-2xl">{item.title}</h3>
      <div className="grid gap-s leading-relaxed text-muted-foreground">
        <ItemContent
          hideMedia={specimenBoard && Boolean(item.imageUrl)}
          item={item}
          language={language}
        />
      </div>
    </div>
  );
  return specimenBoard ? (
    <Card
      asChild
      className="grid gap-md p-sm"
      interaction="static"
      layout="plain"
      surface="portfolio"
    >
      <article>
        {item.imageUrl && (
          <div className="mx-auto w-full max-w-[30.5rem] [&_.work-media_img]:aspect-[3/2] [&_.work-media_img]:object-cover">
            <ItemMedia item={item} language={language} video={false} />
          </div>
        )}
        {content}
      </article>
    </Card>
  ) : (
    <article className="grid gap-md">
      <Separator />
      {content}
    </article>
  );
}
