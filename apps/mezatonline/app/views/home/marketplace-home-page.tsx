import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

import type { CatalogListing } from "@shared/mezatonline-lib/repositories/auctions";
import { listingCategories } from "@shared/mezatonline-lib/services/listing-policy";
import { cn } from "cn";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { ViewEmptyState } from "../../components/view-empty-state";
import { Background } from "../../layout/background/Background";
import { SectionNavigator } from "../../layout/navigation/section-navigator";
import { shellWidthClassName } from "../../layout/page/shell-layout";
import { CTASection } from "../../sections/cta";
import { FAQSection } from "../../sections/faq";
import { HeroSection } from "../../sections/hero";
import { SectionFrame, SectionHeading } from "../../sections/section";
import { FeaturedAuctionsBento } from "../auctions/bento";
import { MarketplaceFeatures } from "./marketplace-features";

const categoryImages = {
  "antiques-and-collectibles": "/category-antiques.jpg",
  "clothing-and-accessories": "/category-clothing.jpg",
  electronics: "/category-electronics.jpg",
  "home-and-living": "/category-home.jpg",
} as const;

export function MarketplaceHomePage({
  listings,
  loadFailed,
  locale,
  messages,
}: {
  listings: CatalogListing[];
  loadFailed: boolean;
  locale: Locale;
  messages: Messages;
}) {
  const { marketplaceHome } = messages;
  const catalog = `/${locale}/auctions`;
  const pageSection = "flex min-h-[calc(100dvh-4.5rem)] snap-start flex-col justify-center";
  // const slides = [
  //   {
  //     href: `/${locale}?lot=clock`,
  //     image: "/pilot-clock-cutout.png",
  //     title: marketplaceHome.examples.clock,
  //   },
  //   {
  //     href: catalog,
  //     image: "/pilot-brooch-cutout.png",
  //     title: marketplaceHome.examples.brooch,
  //   },
  //   {
  //     href: catalog,
  //     image: "/pilot-vase-cutout.png",
  //     title: marketplaceHome.examples.vase,
  //   },
  // ];

  return (
    <div data-home-sections>
      <Background
        className="home-hero-background"
        effect="aurora"
        radius="none"
        variant="transparent"
      >
        <HeroSection
          action={{ href: catalog, label: messages.catalog.title }}
          backgroundImage="/antique-warm-light-bg.png"
          description={marketplaceHome.description}
          eyebrow={
            <>
              <span />
              {marketplaceHome.features.eyebrow}
            </>
          }
          footer={
            <nav aria-label={marketplaceHome.categories} className="pt-6">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
                <li>
                  <CategoryCard
                    explore={messages.pageLayout.explore}
                    href={catalog}
                    image="/category-all.jpg"
                    label={marketplaceHome.all}
                  />
                </li>
                {listingCategories.map((category) => (
                  <li key={category}>
                    <CategoryCard
                      explore={messages.pageLayout.explore}
                      href={{ pathname: catalog, query: { category } }}
                      image={categoryImages[category]}
                      label={messages.listingPolicy.categories[category]}
                    />
                  </li>
                ))}
              </ul>
            </nav>
          }
          notes={
            <>
              <span>
                <i aria-hidden="true">✓</i>
                {marketplaceHome.features.items.invites.title}
              </span>
              <span>
                <i aria-hidden="true">✓</i>
                {marketplaceHome.features.items.serverBids.title}
              </span>
            </>
          }
          secondaryHref={`/${locale}/listing-policy`}
          secondaryLabel={messages.listingPolicy.title}
          sectionId="home"
          title={
            <>
              {marketplaceHome.lead}
              <br />
              <span>{marketplaceHome.punchline}</span>
            </>
          }
          // visual={<HeroImageCarousel labels={labels} slides={slides} />}
        />
      </Background>
      <SectionFrame
        className={cn(pageSection, shellWidthClassName)}
        heading={
          <SectionHeading
            id="featured-auctions-heading"
            level={2}
            title={marketplaceHome.featured}
          />
        }
        id="featured-auctions"
        sectionType="featured-auctions"
      >
        {loadFailed ? (
          <Banner variant="warning">{messages.catalog.loadFailed}</Banner>
        ) : listings.length ? (
          <FeaturedAuctionsBento
            canonical
            listings={listings}
            locale={locale}
            messages={messages}
          />
        ) : (
          <ViewEmptyState title={marketplaceHome.empty} />
        )}
      </SectionFrame>
      <MarketplaceFeatures
        className={cn(pageSection, shellWidthClassName)}
        labels={marketplaceHome}
      />
      <div className={pageSection}>
        <FAQSection
          description={marketplaceHome.faq.description}
          eyebrow={
            <>
              <span />
              {marketplaceHome.faq.eyebrow}
            </>
          }
          items={Object.entries(marketplaceHome.faq.items).map(([id, item]) => ({
            content: <p>{item.body}</p>,
            id,
            title: item.title,
          }))}
          revealLabels={marketplaceHome.featuredReveal}
          title={marketplaceHome.faq.title}
        />
      </div>
      <div className="py-10 sm:py-14">
        <CTASection
          action={{ href: `/${locale}/profile`, label: marketplaceHome.storeCta.action }}
          description={marketplaceHome.storeCta.description}
          eyebrow={
            <>
              <span />
              {marketplaceHome.storeCta.eyebrow}
            </>
          }
          headingId="home-store-cta-title"
          note={marketplaceHome.storeCta.note}
          sectionId="store-cta"
          title={
            <>
              {marketplaceHome.storeCta.lead}
              <br />
              {marketplaceHome.storeCta.punchline}
              <span>.</span>
            </>
          }
        />
      </div>
      <SectionNavigator label={marketplaceHome.sections} />
    </div>
  );
}

function CategoryCard({
  explore,
  href,
  image,
  label,
}: {
  explore: string;
  href: ComponentProps<typeof Link>["href"];
  image: string;
  label: string;
}) {
  return (
    <Link
      className="group block overflow-hidden rounded-2xl border border-background/20 bg-card shadow-[0_16px_40px_color-mix(in_srgb,var(--foreground)_10%,transparent)] transition-[border-color,box-shadow,transform] duration-theme ease-theme motion-safe:hover:-translate-y-1 motion-safe:hover:border-background/40 motion-safe:hover:shadow-[0_22px_48px_color-mix(in_srgb,var(--foreground)_16%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      href={href}
    >
      <span className="relative block aspect-[4/3] overflow-hidden">
        <Image
          alt=""
          className="object-cover transition-transform duration-700 ease-theme motion-safe:group-hover:scale-105"
          fill
          sizes="(min-width: 1280px) 16rem, (min-width: 640px) 30vw, 46vw"
          src={image}
        />
        <span className="absolute inset-0 bg-linear-to-t from-foreground/85 via-foreground/25 to-foreground/10" />
        <span className="absolute inset-x-0 bottom-0 grid gap-0.5 bg-linear-to-t from-foreground/92 via-foreground/84 to-foreground/72 px-3 py-2 text-background sm:px-3.5 sm:py-2.5">
          <span className="font-display text-base leading-tight font-medium tracking-tight wrap-anywhere sm:text-lg">
            {label}
          </span>
          <span className="flex items-center gap-1 text-xs text-background/75 transition-colors duration-theme group-hover:text-background">
            {explore}
            <span
              aria-hidden="true"
              className="transition-transform duration-theme motion-safe:group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
