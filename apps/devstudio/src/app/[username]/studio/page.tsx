import { notFound, redirect } from "next/navigation";

import { pageForgeHandleSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { getPublicRelease } from "@/features/pageforge/public-site/public-release";
import { sitePath } from "@/features/pageforge/routes";

export default async function Page({ params }: { params: Promise<{ username: string }> }) {
  const parsed = pageForgeHandleSchema.safeParse((await params).username);
  if (!parsed.success) notFound();
  const repository = await requirePageForgeBuilder();
  const sites = await repository.listSites();
  const handle = (await getPublicRelease(parsed.data, ""))?.handle ?? parsed.data;
  const site = sites.find((item) => item.handle === handle);
  if (!site) notFound();
  redirect(sitePath(site.id));
}
