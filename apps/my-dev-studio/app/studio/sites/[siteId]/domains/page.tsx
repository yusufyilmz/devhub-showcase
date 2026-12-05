import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { customDomainsEnabled } from "@/services/pageforge/domain-routing";
import { getPageForgeDomainRepository } from "@/services/pageforge/get-draft-repository";
import { DomainView } from "@/views/pageforge/domain";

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
  const claim = await (await getPageForgeDomainRepository()).read(id);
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
