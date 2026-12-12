"use client";

import { useEffect, useState } from "react";

import type { PageForgePageContent } from "@shared/types";
import { Button } from "@shared/ui/button";
import {
  type PreviewAppearance,
  type PreviewDevice,
  PreviewToolbar,
} from "@shared/ui/preview-toolbar";
import { PageForgePageComposition, useSystemPageForgeTheme } from "@shared/ui_old/pageforge";

type PreviewPage = { content: PageForgePageContent; id: string; key: string };

function pageHash(key: string) {
  return `#starter-${key}`;
}

export function TemplateLivePreview({
  backHref,
  label,
  pages,
}: {
  backHref: string;
  label: string;
  pages: readonly PreviewPage[];
}) {
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [appearance, setAppearance] = useState<PreviewAppearance | null>(null);
  const [selectedKey, setSelectedKey] = useState(pages[0]?.key);
  const systemTheme = useSystemPageForgeTheme();
  useEffect(() => {
    function selectFromHash() {
      const { hash } = window.location;
      const linkedPage = pages.find(({ key }) => pageHash(key) === hash);
      // Page content also contains its own anchors, including the skip link.
      if (linkedPage || !hash) setSelectedKey(linkedPage?.key ?? pages[0]?.key);
    }

    window.addEventListener("hashchange", selectFromHash);
    selectFromHash();
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [pages]);

  const page = pages.find(({ key }) => key === selectedKey) ?? pages[0];
  const navigationLabels = Object.fromEntries(
    pages.map(({ content, id }) => [id, content.document.title]),
  );

  if (!page) return null;

  return (
    <main className="w-full" id="admin-content" tabIndex={-1}>
      <header className="flex flex-col items-center justify-between gap-xs border-border border-b bg-card px-sm py-xs lg:flex-row lg:flex-wrap lg:gap-md lg:px-lg">
        <div className="flex flex-wrap items-center justify-center gap-xs">
          <Button href={backHref} presentation="expressive" size="sm" variant="ghost">
            Back
          </Button>
          <h1 className="font-medium text-sm">{label}</h1>
        </div>
        <nav aria-label="Preview pages" className="flex flex-wrap justify-center gap-xs">
          {pages.map(({ id, key }) => (
            <Button
              aria-current={page.id === id ? "page" : undefined}
              href={pageHash(key)}
              key={id}
              presentation="expressive"
              size="sm"
              variant={page.id === id ? "outline" : "ghost"}
            >
              {navigationLabels[id]}
            </Button>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-xs">
          <PreviewToolbar
            appearance={appearance ?? systemTheme}
            className="gap-xs border-0 p-0 [&_fieldset:first-child]:hidden sm:[&_fieldset:first-child]:flex"
            device={device}
            onAppearanceChange={setAppearance}
            onDeviceChange={setDevice}
          />
          <Button href={`${backHref}#apply-template`} presentation="expressive" size="sm">
            Use template
          </Button>
        </div>
      </header>
      <section
        aria-label="Template preview"
        className={
          device === "phone"
            ? "mt-md overflow-clip rounded-xl border border-border"
            : "overflow-clip"
        }
        style={{
          boxSizing: "border-box",
          marginInline: "auto",
          maxWidth: device === "phone" ? 375 : "80rem",
          width: "100%",
        }}
      >
        <PageForgePageComposition
          content={page.content}
          embedded
          hrefForPage={(target) => {
            const destination = pages.find(({ id }) => id === target);
            return destination ? pageHash(destination.key) : undefined;
          }}
          mediaPlaceholders
          navigationLabels={navigationLabels}
          pageId={page.id}
          settings={{
            homePageId: pages[0]?.id ?? null,
            navigation: pages.map(({ id }) => id),
            schemaVersion: 1,
            theme: appearance ?? "system",
            title: label,
          }}
        />
      </section>
    </main>
  );
}
