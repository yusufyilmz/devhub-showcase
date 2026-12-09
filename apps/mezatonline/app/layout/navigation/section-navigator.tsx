"use client";

import { type CSSProperties, useEffect, useState } from "react";

type PageSection = { description?: string; id: string; title: string };

const styles = {
  link: "group/section relative flex h-[min(24px,calc(60dvh/var(--section-count)))] min-h-1 w-8 items-center justify-end rounded-sm px-1 no-underline focus-visible:outline-2 focus-visible:outline-ring aria-[current=location]:[&_.section-navigator-marker]:w-6 aria-[current=location]:[&_.section-navigator-marker]:bg-primary",
  marker:
    "section-navigator-marker h-[3px] w-2.5 rounded-full bg-muted-foreground/45 group-hover/section:bg-foreground/70 motion-safe:transition-[width,background-color]",
  preview:
    "pointer-events-none invisible absolute top-1/2 right-full grid w-[min(16.25rem,calc(100vw-72px))] -translate-y-1/2 gap-1 rounded-lg border border-border/70 bg-popover p-3 text-start text-popover-foreground opacity-0 shadow-md wrap-anywhere group-focus-visible/section:visible group-focus-visible/section:opacity-100 [@media(hover:hover)]:group-hover/section:visible [@media(hover:hover)]:group-hover/section:opacity-100 [&>strong]:text-sm [&>strong]:font-semibold [&>span]:text-xs [&>span]:leading-relaxed [&>span]:text-muted-foreground",
  root: "fixed top-1/2 right-0.5 z-40 flex max-h-[65dvh] -translate-y-1/2 flex-col gap-0.5 min-[901px]:right-2",
} as const;

function discoverPageSections(): PageSection[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>("main section, main [data-page-section]"),
  )
    .filter((node) => {
      const heading = node.querySelector("h1, h2");
      const parent = node.parentElement?.closest("section, [data-page-section]");
      const nested =
        parent &&
        parent.querySelector("h1, h2")?.closest("section, [data-page-section]") === parent;
      return (
        !nested &&
        node.getClientRects().length > 0 &&
        !node.closest("[hidden], [aria-hidden='true']") &&
        heading?.closest("section, [data-page-section]") === node
      );
    })
    .map((node, index) => {
      if (!node.id) node.id = `page-section-${index + 1}`;
      return {
        description: Array.from(node.querySelectorAll("p"))
          .find((paragraph) => paragraph.closest("section, [data-page-section]") === node)
          ?.textContent?.trim()
          .slice(0, 160),
        id: node.id,
        title: node.querySelector("h1, h2")?.textContent?.trim() || "Section",
      };
    });
}

function currentPageSection(sections: PageSection[]) {
  const visible = sections.filter(({ id }) => document.getElementById(id)?.getClientRects().length);
  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8
  ) {
    return visible.at(-1)?.id ?? "";
  }
  return (
    visible
      .filter(
        ({ id }) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY) <=
          window.innerHeight * 0.35,
      )
      .at(-1)?.id ??
    visible[0]?.id ??
    ""
  );
}

/** Side index adapted from DevHub Showcase `navigation/section-navigator`. */
export function SectionNavigator({ label }: { label: string }) {
  const [items, setItems] = useState<PageSection[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    let entries: PageSection[] = [];
    const refresh = () => {
      entries = discoverPageSections();
      setItems((previous) =>
        JSON.stringify(previous) === JSON.stringify(entries) ? previous : entries,
      );
      setActive(currentPageSection(entries));
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(currentPageSection(entries)));
    };
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });
    refresh();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  if (items.length < 2) return null;

  return (
    <nav
      aria-label={label}
      className={styles.root}
      style={{ "--section-count": items.length } as CSSProperties}
    >
      {items.map((item) => (
        <a
          aria-current={active === item.id ? "location" : undefined}
          className={styles.link}
          href={`#${encodeURIComponent(item.id)}`}
          key={item.id}
        >
          <span className="sr-only">{item.title}</span>
          <span aria-hidden="true" className={styles.marker} />
          <span aria-hidden="true" className={styles.preview}>
            <strong>{item.title}</strong>
            {item.description ? <span>{item.description}</span> : null}
          </span>
        </a>
      ))}
    </nav>
  );
}
