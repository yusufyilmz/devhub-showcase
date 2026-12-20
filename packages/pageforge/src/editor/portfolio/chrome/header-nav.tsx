"use client";

import { useEffect, useState } from "react";

import { cn } from "@mydevstudio/ui/cn";

import { currentPageSection } from "./active-section";
import type { HeaderAlign, HeaderLink } from "./header-types";
import { headerStyles } from "./styles";

/** The link for the section in view, or for the current path when links point at pages. */
function useActiveHref(links: readonly HeaderLink[], activeHref?: string) {
  const [active, setActive] = useState(activeHref);
  useEffect(() => {
    if (activeHref) return setActive(activeHref);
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
  }, [links, activeHref]);
  return active;
}

export function HeaderNav({
  align,
  activeHref,
  label,
  links,
}: {
  align: HeaderAlign;
  activeHref?: string;
  label: string;
  links: readonly HeaderLink[];
}) {
  const active = useActiveHref(links, activeHref);
  return (
    <nav aria-label={label} className={cn(headerStyles.links, headerStyles.linksAlign[align])}>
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
