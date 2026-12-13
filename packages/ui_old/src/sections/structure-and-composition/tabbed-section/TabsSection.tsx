import { Card } from "../../../cards";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { ItemMedia } from "../../../display/media/ItemMedia";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../forms/tabs/tabs";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";

type TabsSectionProps = SectionProps & {
  defaultSelectedItemId?: string;
  eyebrow?: string;
};

export function TabsSection(props: TabsSectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.renderer === "tabs") return <ProjectDossier {...props} />;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(section.composition ?? "tabs", "tabs", "tabs")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="tabs"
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

function ProjectDossier({ defaultSelectedItemId, eyebrow, language, section }: TabsSectionProps) {
  const headingId = `${section.id}-heading`;
  const initialItemId =
    section.items.find((item) => item.id === defaultSelectedItemId)?.id ?? section.items[0]?.id;
  return (
    <section
      aria-labelledby={headingId}
      className="@container min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl data-[alignment=center]:text-center data-[alignment=right]:text-end data-[alignment=center]:[&_.section-frame-heading_p]:mx-auto data-[alignment=right]:[&_.section-frame-heading_p]:ms-auto"
      data-alignment={section.options?.alignment ?? "left"}
      data-section-type="tabs"
      id={section.id}
    >
      <SectionHeading
        className="mb-lg [&_.eyebrow]:font-mono [&_.eyebrow]:text-xs [&_.eyebrow]:text-primary @min-[40rem]:[&_[data-heading-variant]]:text-6xl"
        description={section.options?.description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={section.title}
        variant="display"
      />
      {initialItemId && (
        <Tabs
          className="gap-lg"
          defaultValue={initialItemId}
          key={JSON.stringify(section.items.map(({ id }) => id))}
        >
          <TabsList
            aria-label={section.title}
            className="h-auto w-full flex-wrap justify-start gap-xs @min-[32rem]:w-fit group-data-[orientation=horizontal]/tabs:h-auto"
          >
            {section.items.map((item) => (
              <TabsTrigger
                className="h-auto min-h-11 whitespace-normal px-md py-2 data-[state=active]:border-primary/70 dark:data-[state=active]:border-primary/70 [&>span]:whitespace-normal"
                key={item.id}
                value={item.id}
              >
                {item.title}
              </TabsTrigger>
            ))}
          </TabsList>
          {section.items.map((item) => (
            <TabsContent
              className="focus-visible:ring-2 focus-visible:ring-ring"
              key={item.id}
              value={item.id}
            >
              <Card className="p-md" interaction="static" layout="plain" surface="portfolio">
                <div
                  className={
                    item.imageUrl
                      ? "grid min-w-0 items-center gap-lg @min-[36rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]"
                      : "min-w-0"
                  }
                >
                  {item.imageUrl && (
                    <div className="[&_.work-media_img]:aspect-video [&_.work-media_img]:object-cover">
                      <ItemMedia item={item} language={language} video={false} />
                    </div>
                  )}
                  <div className="grid min-w-0 content-center gap-xs wrap-anywhere [&_a]:underline [&_pre]:overflow-x-auto">
                    <p className="font-mono text-xs font-medium tracking-wide text-primary uppercase">
                      {item.period ?? item.title}
                    </p>
                    <div className="space-y-xs text-xl leading-tight font-semibold tracking-tight text-foreground @min-[40rem]:text-2xl @min-[64rem]:text-[2.25rem]">
                      <ItemContent
                        hideMedia={Boolean(item.imageUrl)}
                        item={{ ...item, period: undefined }}
                        language={language}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </section>
  );
}
