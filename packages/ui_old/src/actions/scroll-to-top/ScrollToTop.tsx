/** Adapted from Once UI (MIT). Copyright (c) 2024-2025 Once UI. */
"use client";

import { useEffect, useState } from "react";

import { ArrowUp } from "lucide-react";

import { Button as LibraryButton } from "../button/Button";
import { scrollToTopClassName } from "./styles";
import type { ScrollToTopOptions } from "./types";

export function ScrollToTop({ children, offset = 300 }: ScrollToTopOptions) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return (
    <LibraryButton
      aria-hidden={!visible}
      aria-label={children == null ? "Scroll to top" : undefined}
      className={scrollToTopClassName(visible, children == null)}
      onClick={() =>
        window.scrollTo({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
          top: 0,
        })
      }
      tabIndex={visible ? 0 : -1}
      type="button"
      variant="outline"
    >
      {children ?? <ArrowUp aria-hidden="true" />}
    </LibraryButton>
  );
}
