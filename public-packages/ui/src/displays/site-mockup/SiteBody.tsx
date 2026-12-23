import Image from "next/image";

import { cn } from "../../styles/cn";
import { displayFont, mediaClass, sizes } from "./styles";
import type { SiteMockupData, SiteMockupSize } from "./types";

type BodyProps = { site: SiteMockupData; size: SiteMockupSize };

const list = "m-0 list-none p-0";
const note = "text-[8px] tracking-[0.04em] text-muted-foreground";
const split =
  "grid flex-1 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-stretch gap-[14px] max-[761px]:grid-cols-[minmax(0,1fr)]";

// Line height follows the size: tailwind-merge drops a `leading-*` that comes before it.
const headingClass = (size: SiteMockupSize) =>
  cn(
    "mx-0 mt-[4px] mb-[8px]",
    sizes[size].heading,
    "leading-[1.05] tracking-[-0.03em]",
    displayFont,
  );

function Media({ className, src }: { className?: string; src: string }) {
  return (
    <Image
      alt=""
      className={cn(mediaClass, className)}
      height={400}
      loading="lazy"
      src={src}
      width={600}
    />
  );
}

function RestaurantBody({ site, size }: BodyProps) {
  return (
    <div className={split}>
      <div>
        <small className={note}>{site.intro}</small>
        <h3 className={headingClass(size)}>{site.headline}</h3>
        <ul className={list}>
          {site.items.map(({ meta, name }) => (
            <li className="flex items-baseline gap-[6px] py-[5px]" key={name}>
              <span>{name}</span>
              <i
                aria-hidden="true"
                className="flex-1 border-b border-dotted border-[color-mix(in_srgb,var(--foreground)_35%,transparent)]"
              />
              <b className="text-primary">{meta}</b>
            </li>
          ))}
        </ul>
      </div>
      <Media className="max-[761px]:hidden" src={site.images[0] ?? ""} />
    </div>
  );
}

function BlogBody({ site, size }: BodyProps) {
  return (
    <div className="grid flex-1 grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-[16px] max-[761px]:grid-cols-[minmax(0,1fr)]">
      <article>
        <Media className={cn("mb-[8px]", sizes[size].journalMedia)} src={site.images[0] ?? ""} />
        <small className={note}>{site.intro}</small>
        <h3 className={headingClass(size)}>{site.headline}</h3>
      </article>
      <ol className={cn(list, "grid content-start max-[761px]:hidden")}>
        {site.items.map(({ meta, name }) => (
          <li className="grid gap-[2px] border-b border-border py-[8px]" key={name}>
            <strong className={cn("text-[10px]", displayFont)}>{name}</strong>
            <small className={note}>{meta}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ShopBody({ site, size }: BodyProps) {
  return (
    <div>
      <h3 className={cn(headingClass(size), "mb-0")}>{site.headline}</h3>
      <small className={note}>{site.intro}</small>
      <ul
        className={cn(
          list,
          "mt-[8px] grid grid-flow-col grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-[10px]",
        )}
      >
        {site.items.map(({ meta, name }, index) => (
          <li className="grid gap-[4px]" key={name}>
            <Media
              className={cn("bg-secondary", sizes[size].shopMedia)}
              src={site.images[index] ?? ""}
            />
            <span>{name}</span>
            <b className="text-primary">{meta}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServicesBody({ site, size }: BodyProps) {
  return (
    <div className={split}>
      <div>
        <h3 className={headingClass(size)}>{site.headline}</h3>
        <ul className={list}>
          {site.items.map(({ meta, name }, index) => (
            <li
              className="grid grid-cols-[auto_1fr_auto] gap-[8px] border-t border-border py-[6px]"
              key={name}
            >
              <b className="text-primary">0{index + 1}</b>
              <span>{name}</span>
              <small className={note}>{meta}</small>
            </li>
          ))}
        </ul>
        <span className="mt-[10px] inline-block rounded-[var(--portfolio-radius,999px)] bg-primary px-[10px] py-[5px] font-semibold text-background">
          {site.intro} ↗
        </span>
      </div>
      <Media className="max-[761px]:hidden" src={site.images[0] ?? ""} />
    </div>
  );
}

function PortfolioBody({ site, size }: BodyProps) {
  return (
    <div>
      <small className={note}>{site.intro}</small>
      <h3 className={headingClass(size)}>{site.headline}</h3>
      <ul
        className={cn(
          list,
          "grid grid-flow-col grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-[10px]",
        )}
      >
        {site.items.map(({ meta, name }, index) => (
          <li className="grid gap-[4px]" key={name}>
            <Media className={sizes[size].workMedia} src={site.images[index] ?? ""} />
            <strong>{name}</strong>
            <small className={note}>{meta}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

const bodies = {
  blog: BlogBody,
  portfolio: PortfolioBody,
  restaurant: RestaurantBody,
  services: ServicesBody,
  shop: ShopBody,
};

export function SiteBody(props: BodyProps) {
  const Body = bodies[props.site.kind];
  return <Body {...props} />;
}
