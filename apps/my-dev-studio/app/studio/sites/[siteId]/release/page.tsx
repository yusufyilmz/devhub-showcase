import { notFound } from "next/navigation";

import { getPageForgeReleases } from "@shared/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@shared/types";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { ReleaseReviewView } from "@/views/pageforge/release-review";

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
      result={result}
      review={review}
      siteId={id.data}
    />
  );
}
