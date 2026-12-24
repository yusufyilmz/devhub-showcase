import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { CollectionFrame } from "../CollectionFrame";
import { SectionItems } from "../content/SectionItems";
import { isSectionImage } from "../content/section-image";
import type { SectionProps } from "../types";
import { DishRow } from "./DishRow";

type MenuItem = SectionProps["section"]["items"][number];

export type MenuSectionProps = SectionProps & {
  layout?: "featured" | "grouped-list";
  categories?: readonly { id: string; title: string; itemIds: readonly string[] }[];
  availability?: Readonly<Record<string, string>>;
};

function MenuItemList({
  items,
  availability,
}: {
  items: readonly MenuItem[];
  availability?: MenuSectionProps["availability"];
}) {
  if (!items.length) return null;

  return (
    <ul className="m-0 list-none p-0">
      {items.map(({ body, details, id, title, value }) => (
        <li key={id}>
          <DishRow
            availability={
              availability && Object.hasOwn(availability, id) ? availability[id] : undefined
            }
            description={body}
            note={details?.join(" · ")}
            price={value}
            title={title}
          />
        </li>
      ))}
    </ul>
  );
}

function MenuEditorial({ section, layout, categories = [], availability }: MenuSectionProps) {
  const headingId = `${section.id}-heading`;
  const feature =
    layout === "featured" && section.items.find((item) => isSectionImage(item.imageUrl));
  const groups = categories.map((category) => ({
    ...category,
    items: section.items.filter((item) => category.itemIds.includes(item.id)),
  }));
  const categorized = new Set(categories.flatMap((category) => category.itemIds));
  const remaining = section.items.filter((item) => !categorized.has(item.id));

  return (
    <Section
      aria-labelledby={headingId}
      className="mx-auto grid max-w-7xl gap-lg px-5 py-xl"
      id={section.id}
      layout="custom"
    >
      <div
        className={
          feature
            ? "grid min-w-0 gap-lg md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]"
            : "mx-auto grid w-full max-w-4xl items-start gap-lg"
        }
      >
        {feature && (
          // biome-ignore lint/performance/noImgElement: Consumer media loads in the browser without a server proxy.
          <img
            alt={feature.title}
            className="aspect-[4/3] w-full rounded-xl object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
            src={feature.imageUrl}
          />
        )}
        <div className="grid min-w-0 gap-md self-center">
          <div className={layout === "grouped-list" ? "sr-only" : undefined}>
            <SectionHeading
              description={section.options?.description}
              id={headingId}
              level={2}
              title={section.title}
            />
          </div>
          {groups
            .filter(({ items }) => items.length)
            .map(({ id, items, title }) => (
              <div className="grid gap-1" key={id}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <MenuItemList availability={availability} items={items} />
              </div>
            ))}
          <MenuItemList availability={availability} items={remaining} />
        </div>
      </div>
    </Section>
  );
}

export function MenuSection(props: MenuSectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (props.layout) return <MenuEditorial {...props} />;
  return (
    <CollectionFrame section={section} type="menu" view="menu">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}
