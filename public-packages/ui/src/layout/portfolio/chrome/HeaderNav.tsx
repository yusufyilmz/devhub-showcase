"use client";

import { useEffect, useState } from "react";

import { cn } from "../../../styles/cn";
import { currentPageSection } from "./active-section";
import { headerStyles } from "./styles";
import type { PortfolioLink } from "./types";

/** The link for the section in view, or for the current path when links point at pages. */
function useActiveHref(links: readonly PortfolioLink[]) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const anchors = links
      .filter(({ href }) => href.startsWith("#"))
      .map(({ href, label }) => ({ id: href.slice(1), title: label }));
    if (!anchors.length) {
      const path = window.location.pathname;
      setActive(
        links
          .filter(
            ({ href }) => href.startsWith("/") && (path === href || path.startsWith(`${href}/`)),
          )
          .sort((a, b) => b.href.length - a.href.length)[0]?.href,
      );
      return;
    }
    const update = () => {
      const id = currentPageSection(anchors);
      setActive(id ? `#${id}` : undefined);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [links]);
  return active;
}

export function HeaderNav({ label, links }: { label: string; links: readonly PortfolioLink[] }) {
  const active = useActiveHref(links);
  return (
    <nav aria-label={label} className={headerStyles.links}>
      {links.map(({ href, label: text }) => (
        <a
          aria-current={href === active ? "true" : undefined}
          className={cn(headerStyles.link, href === active && headerStyles.linkActive)}
          href={href}
          key={href}
        >
          {text}
        </a>
      ))}
    </nav>
  );
}
