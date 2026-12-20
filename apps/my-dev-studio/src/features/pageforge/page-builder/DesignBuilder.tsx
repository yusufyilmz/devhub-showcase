"use client";

import { PageBuilder, type PageBuilderProps } from "@internal/pageforge/page-builder";

import {
  draftAssetPath,
  pagePath,
  previewPath,
  releasePath,
  sitePath,
} from "@/features/pageforge/routes";

type Props = Pick<
  PageBuilderProps,
  "initial" | "snapshot" | "settings" | "save" | "assets" | "collections" | "sectionAssistant"
> & {
  siteId: string;
  pageId: string;
  pages: { id: string; title: string }[];
};

export function DesignBuilder({ siteId, pageId, pages, ...props }: Props) {
  const labels = Object.fromEntries(pages.map((p) => [p.id, p.title]));
  return (
    <PageBuilder
      {...props}
      assetUrl={(id) => draftAssetPath(siteId, id)}
      links={{
        original: `${pagePath(siteId, pageId)}?builder=original`,
        preview: previewPath(siteId, pageId),
        release: releasePath(siteId),
        site: sitePath(siteId),
      }}
      navigationLabels={labels}
      pageId={pageId}
    />
  );
}
