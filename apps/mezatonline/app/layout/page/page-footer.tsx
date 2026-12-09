// Adapted from DevHub Showcase's platform Footer. See the marketplace layout documentation.
import Link from "next/link";

import { listingCategories } from "@shared/mezatonline-lib/services/listing-policy";
import { cn } from "cn";

import type { Locale, Messages } from "@mezatonline/i18n";

import { MarketplaceBrand } from "../header/marketplace-brand";
import { shellWidthClassName } from "./shell-layout";

export function PageFooter({ locale, messages }: { locale: Locale; messages: Messages }) {
  const home = `/${locale}`;
  const auctions = `${home}/auctions`;
  const groups = [
    {
      links: [{ href: auctions, label: messages.catalog.title }],
      title: messages.pageLayout.explore,
    },
    {
      links: listingCategories.map((category) => ({
        href: `${auctions}?category=${category}`,
        label: messages.listingPolicy.categories[category],
      })),
      title: messages.marketplaceHome.categories,
    },
    {
      links: [{ href: `${home}/listing-policy`, label: messages.listingPolicy.title }],
      title: messages.pageLayout.sellerResources,
    },
  ];

  return (
    <footer className="platform-footer border-t border-border/70 bg-card">
      <div
        className={cn(
          shellWidthClassName,
          "grid gap-7 py-8 md:grid-cols-[minmax(12rem,1fr)_minmax(0,2fr)] md:gap-x-12 md:py-10",
        )}
      >
        <div className="grid content-start justify-items-start gap-3">
          <MarketplaceBrand href={home} label={messages.home.homeLabel} />
          <p className="max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
            {messages.pageLayout.description}
          </p>
        </div>
        <nav
          aria-label={messages.pageLayout.footerNavigation}
          className="grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-3"
        >
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-1 text-sm font-semibold">{title}</h2>
              <ul className="grid gap-1">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      className="inline-flex min-h-8 items-center rounded-sm text-sm wrap-anywhere text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors duration-theme ease-theme"
                      href={href}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
