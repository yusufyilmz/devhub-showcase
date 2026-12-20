import { notFound } from "next/navigation";

import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import { Button } from "@mydevstudio/ui/button";

import { homeCopy } from "../../../features/home/copy";
import { ExampleAppearance } from "../../../features/home/ExampleAppearance";
import { getExample } from "../../../features/home/examples";
import { getLocale } from "../../../lib/locale";

export default async function ExamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const item = getExample((await params).slug);
  if (!item) notFound();
  const locale = await getLocale();
  const copy = homeCopy[locale];
  const home = locale === "tr" ? "/tr" : "/";
  return (
    <>
      <aside className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card p-3 text-card-foreground sm:px-8">
        <Button className="px-0" href={`${home}#examples`} size="sm" variant="link">
          <ArrowLeft aria-hidden="true" />
          {copy.back}
        </Button>
        <span className="max-sm:order-last max-sm:w-full text-sm text-muted-foreground">
          {copy.sample}
        </span>
        <Button href={`/start?layout=${item.type}&lang=${locale}`} size="sm">
          {copy.start}
          <ArrowUpRight aria-hidden="true" />
        </Button>
      </aside>
      <ExampleAppearance appearance={item.profile.appearance}>
        <PortfolioLayout profile={item.profile} username={item.href.slice(1)} />
      </ExampleAppearance>
    </>
  );
}
