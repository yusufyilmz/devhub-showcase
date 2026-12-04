import { notFound, redirect } from "next/navigation";

import { pageForgeHandleSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitePath } from "@/services/pageforge/builder-paths";
import { getPublicRelease } from "@/services/pageforge/public-release";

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
