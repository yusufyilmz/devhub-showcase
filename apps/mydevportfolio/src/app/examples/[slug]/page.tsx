import { notFound } from "next/navigation";

import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";

import { Button } from "@mydevstudio/ui/button";

import { previewWebsite } from "../../../features/editor/components/preview";
import { ExampleAppearance } from "../../../features/home/components/ExampleAppearance";
import { homeCopy } from "../../../features/home/constants/copy";
import { getExample } from "../../../features/home/constants/examples";
import { getLocale } from "../../../utils/locale";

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
        <div className="flex flex-wrap gap-sm">
          <Button href={`${item.href}/cv.pdf`} size="sm" variant="outline">
            <Download aria-hidden="true" />
            {copy.download}
          </Button>
          <Button href={`/start?layout=${item.type}&lang=${locale}`} size="sm">
            {copy.start}
            <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </aside>
      <ExampleAppearance appearance={item.profile.appearance}>
        {previewWebsite(item.profile, item.href.slice(1), true)}
      </ExampleAppearance>
    </>
  );
}
