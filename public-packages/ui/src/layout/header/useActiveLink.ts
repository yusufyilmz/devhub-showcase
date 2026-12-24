"use client";

import { useEffect, useState } from "react";

import type { PageHeaderLink } from "./types";

/**
 * The href of the current link, from the host's `current` flags when any link has one. Otherwise
 * it follows the section in view for `#` links, or compares the path once for the rest.
 */
export function useActiveLink(links: readonly PageHeaderLink[]) {
  const [found, setFound] = useState<string>();
  const hostDecides = links.some((link) => link.current !== undefined);
  useEffect(() => {
    if (hostDecides) return;
    const sections = links.filter((link) => link.href.startsWith("#"));
    if (!sections.length) {
      setFound(links.find((link) => link.href === window.location.pathname)?.href);
      return;
    }
    const update = () => {
      const visible = sections.filter(
        ({ href }) => document.getElementById(href.slice(1))?.getClientRects().length,
      );
      const current = visible.findLast(
        ({ href }) =>
          (document.getElementById(href.slice(1))?.getBoundingClientRect().top ??
            Number.POSITIVE_INFINITY) <=
          window.innerHeight * 0.35,
      );
      setFound((current ?? visible[0])?.href);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [hostDecides, links]);

  return hostDecides ? links.find((link) => link.current)?.href : found;
}
