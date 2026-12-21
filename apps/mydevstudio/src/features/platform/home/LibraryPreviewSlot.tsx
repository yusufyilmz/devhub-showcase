"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

import type { Locale } from "@internal/config/i18n";

const LibraryPreviews = lazy(() => import("./LibraryPreviews"));

export function LibraryPreviewSlot({ locale }: { locale: Locale }) {
  const placeholder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const node = placeholder.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setReady(true);
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const pending = <div aria-hidden="true" className="home-library-placeholder" ref={placeholder} />;
  return ready ? (
    <Suspense fallback={pending}>
      <LibraryPreviews locale={locale} />
    </Suspense>
  ) : (
    pending
  );
}
