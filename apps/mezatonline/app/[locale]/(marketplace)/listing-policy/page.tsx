import { notFound } from "next/navigation";

import { listingCategories } from "@shared/mezatonline-lib/services/listing-policy";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { Button } from "@/app/components/button";
import { ShellLayout } from "@/app/layout/page/shell-layout";
import { ListingCategories } from "@/app/views/listing-policy/listing-categories";
import { ListingExclusions } from "@/app/views/listing-policy/listing-exclusions";
import { ListingProvenance } from "@/app/views/listing-policy/listing-provenance";
import { ListingSubcategories } from "@/app/views/listing-policy/listing-subcategories";

export default async function ListingPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = getMessages(locale).listingPolicy;

  return (
    <ShellLayout
      description={labels.approval}
      headerActions={
        <Button asChild>
          <a href={`/${locale}/account/items`}>{labels.prepareListing}</a>
        </Button>
      }
      innerClassName="grid gap-6"
      title={labels.title}
    >
      <p className="max-w-prose text-sm text-muted-foreground">{labels.disclaimer}</p>
      <nav aria-label={labels.categoryHeading} className="flex flex-wrap gap-2">
        {listingCategories.map((category) => (
          <a
            className="inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-medium"
            href={`#listing-${category}`}
            key={category}
          >
            {labels.categories[category]}
          </a>
        ))}
      </nav>
      <section aria-labelledby="listing-categories" className="grid gap-4">
        <ListingCategories labels={labels} />
        <ListingProvenance labels={labels} />
        <ListingSubcategories labels={labels} />
      </section>
      <ListingExclusions labels={labels} />
    </ShellLayout>
  );
}
