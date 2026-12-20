"use client";

import "./navigator.css";

import { useEffect, useState } from "react";

import { currentEntry, discoverEntries } from "./discover";
import { navigatorStyle, navigatorStyles as styles } from "./styles";
import type { NavigatorEntry, NavigatorProps } from "./types";

const goTo = (entry: NavigatorEntry) => `Go to ${entry.title}`;

/**
 * A fixed rail of markers on the right edge of the page. It lists `items`, or finds the page
 * sections itself, marks the one in view and shows its title and description on hover or focus.
 */
export function Navigator({
  items,
  label = "Page sections",
  getItemLabel = goTo,
  getFallbackId,
  selector,
  headingSelector,
}: NavigatorProps) {
  const [entries, setEntries] = useState<NavigatorEntry[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    let found: NavigatorEntry[] = [];
    const refresh = () => {
      found = items ?? discoverEntries({ getFallbackId, headingSelector, selector });
      setEntries((previous) =>
        JSON.stringify(previous) === JSON.stringify(found) ? previous : found,
      );
      setActive(currentEntry(found));
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(currentEntry(found)));
    };
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, {
      attributeFilter: ["hidden", "aria-hidden"],
      attributes: true,
      childList: true,
      subtree: true,
    });
    refresh();
    // Capture, so scrolling inside a nested box is seen too: scroll events do not bubble.
    window.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", refresh);
    };
  }, [items, selector, headingSelector, getFallbackId]);
  if (entries.length < 2) return null;
  return (
    <nav
      aria-label={label}
      className={styles.root}
      data-slot="navigator"
      style={navigatorStyle(entries.length)}
    >
      {entries.map((entry) => (
        <a
          aria-current={active === entry.id ? "location" : undefined}
          className={styles.link}
          href={`#${encodeURIComponent(entry.id)}`}
          key={entry.id}
        >
          <span className="sr-only">{getItemLabel(entry)}</span>
          <span aria-hidden="true" className={styles.marker} />
          <span aria-hidden="true" className={styles.preview}>
            <strong>{entry.title}</strong>
            {entry.description && <span>{entry.description}</span>}
          </span>
        </a>
      ))}
    </nav>
  );
}
