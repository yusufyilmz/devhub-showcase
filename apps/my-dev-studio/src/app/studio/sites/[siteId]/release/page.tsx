import { notFound } from "next/navigation";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { ReleaseReviewView } from "@/features/pageforge/publishing/ReleaseReviewView";
import { releasePath } from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

import { changeRelease } from "./actions";

export default async function ReleaseReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ result?: string }>;
}) {
  await requirePageForgeBuilder();
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const releases = await getPageForgeReleases();
  const [review, { result }] = await Promise.all([releases.review(id.data), searchParams]);
  if (!review) notFound();
  return (
    <ReleaseReviewView
      change={changeRelease.bind(null, id.data)}
      locale={await getInterfaceLocale(releasePath(id.data))}
      result={result}
      review={review}
      siteId={id.data}
    />
  );
}
