import { cn } from "cn";

import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { Separator } from "../../../layout/separator";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import type { SectionProps } from "../../types";

export function TextSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  const pullQuote = section.options?.layout === "text-pull-quote";
  if (section.renderer === "text" || pullQuote) return <ReadingText {...props} />;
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
      sectionType="text"
      width="reading"
    >
      <div className={sectionFrameProseClassName}>
        <ItemCollections {...props} />
      </div>
    </SectionFrame>
  );
}

function ReadingText({ language, section }: SectionProps) {
  const headingId = `${section.id}-heading`;
  const pullQuote = section.options?.layout === "text-pull-quote";
  const quote = pullQuote ? section.items[1] : undefined;
  const readingItems = section.items.filter((item) => item !== quote);
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "@container scroll-mt-24",
        pullQuote ? "py-xl @min-[64rem]:py-2xl" : "max-w-[48rem]",
        alignment === "center" && "text-center [&_.section-frame-heading_p]:mx-auto",
        alignment === "right" && "text-end [&_.section-frame-heading_p]:ms-auto",
      )}
      context="composed"
      id={section.id}
      labelledBy={headingId}
      layout={pullQuote ? "text-pull-quote" : undefined}
      sectionType="text"
      width={pullQuote ? "contained" : "reading"}
    >
      <div
        className={cn(
          "grid min-w-0 items-start gap-lg",
          quote && "@min-[56rem]:grid-cols-2 @min-[56rem]:gap-xl",
        )}
      >
        <div className="grid min-w-0 content-start gap-md">
          <SectionHeading
            className="@min-[40rem]:[&_[data-heading-variant]]:text-6xl"
            description={section.options?.description}
            id={headingId}
            level={2}
            title={section.title}
            variant="display"
          />
          {!pullQuote && readingItems.length > 0 && (
            <Separator
              className={cn(
                "h-0.5 w-14 rounded-full bg-primary",
                alignment === "center" && "mx-auto",
                alignment === "right" && "ms-auto",
              )}
            />
          )}
          {readingItems.map((item) => (
            <article
              className="grid min-w-0 gap-s leading-relaxed wrap-anywhere [&_a]:underline [&_pre]:overflow-x-auto"
              key={item.id}
            >
              <h3 className="text-[1.375rem] leading-tight font-semibold tracking-tight @min-[40rem]:text-[1.625rem]">
                {item.title}
              </h3>
              <ItemContent item={item} language={language} />
            </article>
          ))}
        </div>
        {quote && (
          <aside className="grid min-w-0 gap-md border-t border-primary/60 pt-md leading-relaxed wrap-anywhere [&_a]:underline [&_blockquote]:grid [&_blockquote]:gap-s [&_blockquote]:font-serif [&_blockquote]:text-2xl [&_blockquote]:leading-tight [&_blockquote]:italic @min-[56rem]:[&_blockquote]:text-4xl [&_pre]:overflow-x-auto">
            <ItemContent item={quote} language={language} quote />
          </aside>
        )}
      </div>
    </SectionFrame>
  );
}
