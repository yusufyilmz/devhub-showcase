"use client";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

import { OriginalPageBuilder } from "@internal/pageforge/page-builder";

import {
  draftAssetPath,
  pageForgeSectionAssistantPath,
  pagePath,
  previewPath,
  sitePath,
} from "@/features/pageforge/routes";

type Props = Omit<ComponentProps<typeof OriginalPageBuilder>, "links"> & { siteId: string };
export function PageBuilder({ siteId, ...props }: Props) {
  const router = useRouter();
  return (
    <OriginalPageBuilder
      {...props}
      links={{
        assetUrl: (id) => draftAssetPath(siteId, id),
        assistant: (id) => pageForgeSectionAssistantPath(siteId, props.pageId, id),
        design: `${pagePath(siteId, props.pageId)}?builder=design`,
        images: `${sitePath(siteId)}#images`,
        preview: (id) => previewPath(siteId, id),
        refresh: () => router.refresh(),
        site: sitePath(siteId),
        upload: async (form) => {
          const response = await fetch(`/api/studio/sites/${siteId}/assets`, {
            body: form,
            headers: { accept: "application/json" },
            method: "POST",
          }).catch(() => undefined);
          return response?.json().catch(() => undefined);
        },
      }}
    />
  );
}
