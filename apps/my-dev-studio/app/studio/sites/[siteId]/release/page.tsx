import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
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
  const repository = await getPageForgeReleaseRepository();
  const [review, { result }] = await Promise.all([repository.review(id.data), searchParams]);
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
