// Adapted from DevHub Showcase's branded Header. See the marketplace layout documentation.
"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import { listingCategories } from "@shared/mezatonline-lib/services/listing-policy";
import { Label } from "@shared/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@shared/ui_old/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui_old/popover";
import { cn } from "cn";
import { Menu, Palette, Search } from "lucide-react";

import { type Locale, locales, type Messages } from "@mezatonline/i18n";

import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { SkipLink } from "../../components/skip-link";
import { ThemeCustomizer } from "../../theme/theme-customizer";
import { shellWidthClassName } from "../page/shell-layout";
import { HeaderLink } from "./header-link";
import { MarketplaceBrand } from "./marketplace-brand";

type NavigationLink = {
  current?: "page" | "location";
  href: string;
  label: string;
};

const overlayClassName = "motion-reduce:animate-none";
const iconClassName = "size-9 sm:size-11";

function MenuLink({ current, href, label }: NavigationLink) {
  return (
    <DropdownMenuItem asChild className="min-h-10 [&[aria-current]]:font-semibold">
      <Link aria-current={current} href={href}>
        {label}
      </Link>
    </DropdownMenuItem>
  );
}

function languageLinks(
  locale: Locale,
  common: Messages["common"],
  route: string,
  query: URLSearchParams | null,
) {
  const suffix = query?.size ? `?${query}` : "";
  return locales.map((next) => ({
    current: next === locale ? ("page" as const) : undefined,
    href: `/${next}${route}${suffix}`,
    label: next === "en" ? common.english : common.turkish,
    locale: next,
  }));
}

function auctionContext(home: string, pathname: string, query: URLSearchParams | null) {
  const auctionBase = `${home}/auctions`;
  const currentAuction = pathname.startsWith(`${auctionBase}/`);
  const selectedLot = query?.get("lot");
  const lot = selectedLot ?? (currentAuction ? pathname.slice(auctionBase.length + 1) : null);
  return {
    auctionBase,
    currentAuction,
    currentCategory: pathname === auctionBase ? query?.get("category") : null,
    isPilotLot: pathname === home && selectedLot != null,
    lotQuery: lot == null ? "" : `?lot=${lotSlug(lot)}`,
  };
}

function getNavigation(
  locale: Locale,
  messages: Messages,
  pathname: string,
  query: URLSearchParams | null,
) {
  const home = `/${locale}`;
  const labels = messages.pageLayout;
  const onSignIn = pathname === `${home}/sign-in`;
  const { auctionBase, currentAuction, currentCategory, isPilotLot, lotQuery } = auctionContext(
    home,
    pathname,
    query,
  );
  const pilotCatalog = `${home}/catalog`;
  const browse = isPilotLot || pathname === pilotCatalog ? pilotCatalog : auctionBase;
  const discover: NavigationLink = {
    current: pathname === browse && !currentCategory ? "page" : undefined,
    href: browse === auctionBase ? browse : `${browse}${lotQuery}`,
    label: messages.catalog.title,
  };
  if (currentAuction || isPilotLot) discover.current = "location";
  const selling: NavigationLink = {
    current: pathname === `${home}/account/items` ? "page" : undefined,
    href: `${home}/account/items${lotQuery}`,
    label: labels.sell,
  };
  const categories: NavigationLink[] = listingCategories.map((category) => ({
    current: currentCategory === category ? "page" : undefined,
    href: `${auctionBase}?category=${category}`,
    label: messages.listingPolicy.categories[category],
  }));
  return {
    auctionBase,
    categories,
    discover,
    homeCurrent: pathname === home && !isPilotLot ? ("page" as const) : undefined,
    homeHref: onSignIn ? `${home}${lotQuery}` : home,
    languages: languageLinks(locale, messages.common, pathname.slice(home.length), query),
    selling,
    signInHref: onSignIn ? null : `${home}/sign-in${lotQuery}`,
  };
}

export function SiteHeader({
  account,
  compact,
  locale,
  messages,
  notifications,
  signedIn,
}: {
  account?: ReactNode;
  compact: boolean;
  locale: Locale;
  messages: Messages;
  notifications?: ReactNode;
  signedIn: boolean;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const query = useSearchParams();
  const navigation = getNavigation(locale, messages, pathname, query);
  const selling = signedIn ? navigation.selling : undefined;
  const labels = messages.pageLayout;

  return (
    <header className="site-navigation sticky top-0 z-100 border-b border-border/60 bg-background/90 backdrop-blur-lg">
      <SkipLink>{messages.common.skipToContent}</SkipLink>
      <div
        className={cn(
          shellWidthClassName,
          "flex min-h-16 items-center justify-between gap-2 py-1 sm:min-h-[4.5rem] sm:gap-3",
        )}
      >
        <MarketplaceBrand
          current={navigation.homeCurrent}
          href={navigation.homeHref}
          label={messages.home.homeLabel}
        />
        {!compact && (
          <AuctionSearchField
            action={navigation.auctionBase}
            messages={messages}
            value={query?.get("q") ?? ""}
          />
        )}
        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
          {!compact && (
            <AuctionSearch
              action={navigation.auctionBase}
              messages={messages}
              value={query?.get("q") ?? ""}
            />
          )}
          <nav aria-label={messages.common.language} className="hidden items-center lg:flex">
            {navigation.languages.map(({ current, href, label, locale: next }) => (
              <HeaderLink
                aria-current={current}
                aria-label={label}
                className="px-2 text-xs uppercase"
                href={href}
                key={href}
              >
                {next}
              </HeaderLink>
            ))}
          </nav>
          <ThemeCustomizer
            labels={messages.theme}
            trigger={
              <Button
                aria-label={messages.theme.trigger}
                className={iconClassName}
                size="icon"
                variant="ghost"
              >
                <DecorativeIcon icon={Palette} />
              </Button>
            }
          />
          {signedIn && notifications}
          {account}
          {!signedIn && navigation.signInHref && (
            <Button asChild className="px-2 text-xs sm:px-3 sm:text-sm" variant="outline">
              <Link href={navigation.signInHref}>{messages.common.signIn}</Link>
            </Button>
          )}
          <MobileNavigation
            categories={navigation.categories}
            categoriesLabel={messages.marketplaceHome.categories}
            discover={compact ? undefined : navigation.discover}
            languageLabel={messages.common.language}
            languages={navigation.languages}
            navigationLabel={labels.navigation}
            selling={selling}
            triggerLabel={labels.openNavigation}
          />
        </div>
      </div>
      {!compact && (
        <div className={cn(shellWidthClassName, "hidden pb-2 lg:block")}>
          <DesktopNavigation
            categories={navigation.categories}
            discover={navigation.discover}
            label={labels.navigation}
            selling={selling}
          />
        </div>
      )}
    </header>
  );
}

function DesktopNavigation({
  categories,
  discover,
  label,
  selling,
}: {
  categories: NavigationLink[];
  discover: NavigationLink;
  label: string;
  selling?: NavigationLink;
}) {
  return (
    <nav aria-label={label} className="flex min-w-0 items-center gap-1 overflow-x-auto">
      <HeaderLink aria-current={discover.current} href={discover.href}>
        {discover.label}
      </HeaderLink>
      {categories.map((link) => (
        <HeaderLink aria-current={link.current} href={link.href} key={link.href}>
          {link.label}
        </HeaderLink>
      ))}
      {selling && (
        <Button
          asChild
          className="min-h-11 aria-[current=page]:underline aria-[current=page]:underline-offset-4"
        >
          <Link aria-current={selling.current} href={selling.href}>
            {selling.label}
          </Link>
        </Button>
      )}
    </nav>
  );
}

function MobileNavigation({
  categories,
  categoriesLabel,
  discover,
  languageLabel,
  languages,
  navigationLabel,
  selling,
  triggerLabel,
}: {
  categories: NavigationLink[];
  categoriesLabel: string;
  discover?: NavigationLink;
  languageLabel: string;
  languages: NavigationLink[];
  navigationLabel: string;
  selling?: NavigationLink;
  triggerLabel: string;
}) {
  return (
    <div className="lg:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-label={triggerLabel} className={iconClassName} size="icon" variant="ghost">
            <DecorativeIcon icon={Menu} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={cn("w-60", overlayClassName)}
          collisionPadding={12}
          sideOffset={8}
        >
          {discover && (
            <>
              <DropdownMenuLabel>{navigationLabel}</DropdownMenuLabel>
              <MenuLink {...discover} />
              {selling && <MenuLink {...selling} />}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{categoriesLabel}</DropdownMenuLabel>
              {categories.map((link) => (
                <MenuLink key={link.href} {...link} />
              ))}
            </>
          )}
          {discover && <DropdownMenuSeparator />}
          <DropdownMenuLabel>{languageLabel}</DropdownMenuLabel>
          {languages.map((link) => (
            <MenuLink key={link.href} {...link} />
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function AuctionSearchField({
  action,
  messages,
  value,
}: {
  action: string;
  messages: Messages;
  value: string;
}) {
  const label = messages.pageLayout.search;
  return (
    <search aria-label={label} className="hidden min-w-0 flex-1 lg:block">
      <form action={action} className="relative mx-auto w-full max-w-xl" method="get">
        <Label className="sr-only" htmlFor="marketplace-search" unstyled>
          {messages.catalog.q}
        </Label>
        <Input
          className="h-12 pr-12 pl-4"
          defaultValue={value}
          id="marketplace-search"
          maxLength={120}
          name="q"
          placeholder={messages.catalog.q}
          type="search"
        />
        <Button
          aria-label={label}
          className="absolute top-1 right-1 size-10"
          size="icon"
          type="submit"
          variant="ghost"
        >
          <DecorativeIcon icon={Search} />
        </Button>
      </form>
    </search>
  );
}

function AuctionSearch({
  action,
  messages,
  value,
}: {
  action: string;
  messages: Messages;
  value: string;
}) {
  const label = messages.pageLayout.search;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          aria-label={label}
          className={cn(iconClassName, "lg:hidden")}
          size="icon"
          variant="ghost"
        >
          <DecorativeIcon icon={Search} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label={label}
        className={cn("max-w-[calc(100vw-1.5rem)]", overlayClassName)}
        collisionPadding={12}
        sideOffset={8}
      >
        <search aria-label={label}>
          <form action={action} className="grid gap-2" method="get">
            <Label className="text-sm font-medium" htmlFor="marketplace-search-mobile" unstyled>
              {messages.catalog.q}
            </Label>
            <div className="flex items-center gap-2">
              <Input
                defaultValue={value}
                id="marketplace-search-mobile"
                maxLength={120}
                name="q"
                type="search"
              />
              <Button size="sm" type="submit">
                {label}
              </Button>
            </div>
          </form>
        </search>
      </PopoverContent>
    </Popover>
  );
}
