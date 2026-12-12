"use client";

import { useEffect, useState } from "react";

import type { PageForgePageContent } from "@shared/types";
import { type PreviewAppearance, type PreviewDevice, PreviewToolbar } from "@shared/ui_old/layout";
import { PageForgePageComposition, useSystemPageForgeTheme } from "@shared/ui_old/pageforge";
import { StudioButton } from "@shared/ui_old/studio-button";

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
          <StudioButton href={backHref} size="sm" variant="ghost">
            Back
          </StudioButton>
          <h1 className="font-medium text-sm">{label}</h1>
        </div>
        <nav aria-label="Preview pages" className="flex flex-wrap justify-center gap-xs">
          {pages.map(({ id, key }) => (
            <StudioButton
              aria-current={page.id === id ? "page" : undefined}
              href={pageHash(key)}
              key={id}
              size="sm"
              variant={page.id === id ? "outline" : "ghost"}
            >
              {navigationLabels[id]}
            </StudioButton>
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
          <StudioButton href={`${backHref}#apply-template`} size="sm">
            Use template
          </StudioButton>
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
