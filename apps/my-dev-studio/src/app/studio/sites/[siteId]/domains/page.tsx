import { notFound } from "next/navigation";

import { getPageForgeDomains } from "@internal/lib/services/pageforge-domains";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { DomainView } from "@/features/pageforge/publishing/DomainView";
import { customDomainsEnabled } from "@/features/pageforge/publishing/domain-routing";

import { changeDomain } from "./actions";

export default async function SiteDomainPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ result?: string }>;
}) {
  if (!customDomainsEnabled()) notFound();
  const builder = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  const [site, { result }, usage] = await Promise.all([
    builder.readSite(id),
    searchParams,
    builder.usage(id),
  ]);
  if (!site?.handle) notFound();
  const claim = await (await getPageForgeDomains()).read(id);
  return (
    <DomainView
      attach={changeDomain.bind(null, id, "claim")}
      canClaim={usage?.plan === "pro"}
      claim={claim}
      detach={changeDomain.bind(null, id, "detach")}
      handle={site.handle}
      result={result}
      siteId={id}
      verify={changeDomain.bind(null, id, "verify")}
    />
  );
}
