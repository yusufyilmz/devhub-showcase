import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { profile as fallback, getPortfolioCopy, type PortfolioProfile } from "@internal/types";
import { getNameInitials } from "@internal/types/portfolio";
import { Brand } from "@mydevstudio/ui/brand";
import { cn } from "@mydevstudio/ui/cn";
import { Footer } from "@mydevstudio/ui/footer";
import { Wordmark } from "@mydevstudio/ui/wordmark";

import { isWebLink } from "../is-web-link";
import { footerStyles } from "./footer-styles";
import type { FooterLink, FooterLinkGroup, FooterOptions } from "./footer-types";

/** Slot 4 on user pages: the MyDevStudio brand with an invitation to build your own. */
export function PortfolioFooterPlatform({ locale = "en" }: { locale?: Locale }) {
  const { homeFooter } = getMessages(locale).home;
  return (
    <>
      <Brand href="/" />
      <p className={footerStyles.description}>{homeFooter.platformTagline}</p>
      <a className={footerStyles.action} href="/login">
        {homeFooter.createWebsite}
        <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    </>
  );
}

/** Contact column: visible profile contact fields, then the owner's own footer links. */
function contactLinks(profile: PortfolioProfile): FooterLink[] {
  const visible = (field: "email" | "website" | "linkedin" | "github") =>
    Boolean(profile[field]?.trim()) && profile.websiteFields?.[field] !== false;
  const links: FooterLink[] = [];
  if (visible("email")) {
    links.push({ href: `mailto:${profile.email}`, id: "profile-email", label: profile.email });
  }
  for (const [field, label] of [
    ["website", getPortfolioCopy(profile.portfolioLanguage).website],
    ["linkedin", "LinkedIn"],
    ["github", "GitHub"],
  ] as const) {
    if (visible(field) && isWebLink(profile[field])) {
      links.push({ external: true, href: profile[field], id: `profile-${field}`, label });
    }
  }
  for (const link of profile.footer?.links ?? []) {
    if (isWebLink(link.href) && link.label.trim()) links.push({ ...link, external: true });
  }
  return links;
}

/** What a user page shows when the caller passes only the owner's profile. */
function profileDefaults(
  profile: PortfolioProfile | undefined,
  explore: readonly FooterLink[] | undefined,
  hasPlatform: boolean,
): {
  action?: ReactNode;
  brand?: ReactNode;
  credit?: string;
  description?: string;
  groups: readonly FooterLinkGroup[];
} {
  if (!profile) return { groups: [] };
  const text = getPortfolioCopy(profile.portfolioLanguage);
  return {
    action: hasPlatform ? undefined : (
      <a className={footerStyles.action} href="/login">
        {text.createCv}
        <ArrowUpRight aria-hidden="true" size={14} />
      </a>
    ),
    brand: (
      <a
        aria-label={`${getNameInitials(profile.name)} · ${profile.name}`}
        className="no-underline! hover:opacity-80"
        href="#main-content"
      >
        <Wordmark className="leading-none" initials={getNameInitials(profile.name)} size="lg" />
      </a>
    ),
    credit: `© ${new Date().getFullYear()} ${profile.name}`,
    description: profile.footer?.description?.trim() || text.footer,
    groups: [
      { links: explore ?? [], title: text.explore },
      { links: contactLinks(profile), title: text.contact },
    ],
  };
}

function FooterNavigation({
  columns,
  groups,
  label,
}: {
  columns: keyof typeof footerStyles.navigationSpan;
  groups: readonly FooterLinkGroup[];
  label: string;
}) {
  return (
    <nav
      aria-label={label}
      className={cn(footerStyles.navigation, footerStyles.navigationSpan[columns])}
    >
      {groups.map(({ title, links }) => (
        <div className="min-w-0" key={title}>
          <h2 className={footerStyles.groupTitle}>{title}</h2>
          <ul className={footerStyles.linkList}>
            {links.map(({ id, href, label: text, external }) => (
              <li key={id ?? href}>
                <a
                  className={footerStyles.link}
                  href={href}
                  rel={external ? "noopener noreferrer" : undefined}
                  target={external ? "_blank" : undefined}
                >
                  {text}
                  {external && <ArrowUpRight aria-hidden="true" className="shrink-0" size={13} />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function FooterLegal({ credit, settings }: { credit?: ReactNode; settings?: ReactNode }) {
  if (!credit && !settings) return null;
  return (
    <div className={footerStyles.credit}>
      {credit ? <p className="m-0">{credit}</p> : <span />}
      {settings ? <div className={footerStyles.settings}>{settings}</div> : null}
    </div>
  );
}

/**
 * Shared site footer. Platform pages pass `brand` and `groups`; user pages pass `profile`
 * (owner wordmark, footer text, Explore and Contact columns) and `platform` for the
 * MyDevStudio block on the right.
 */
export function PortfolioFooter({
  brand,
  description,
  profile = brand == null && description == null ? fallback : undefined,
  action,
  groups,
  explore,
  credit,
  settings,
  navigationLabel,
  platform,
  className,
  contentClassName,
}: FooterOptions) {
  const defaults = profileDefaults(profile, explore, Boolean(platform));
  const linkGroups = (groups ?? defaults.groups).filter((group) => group.links.length);
  const footerBrand = brand ?? defaults.brand;
  const footerDescription = description ?? defaults.description;
  const footerAction = action ?? defaults.action;
  const footerCredit = credit ?? defaults.credit;
  const navLabel = navigationLabel ?? getPortfolioCopy(profile?.portfolioLanguage).footerNavigation;
  // 12-column row: link columns take 2 each, the platform block 3, the brand the rest.
  const columns = Math.min(linkGroups.length, 4) as 0 | 1 | 2 | 3 | 4;
  const brandSpan = Math.max(4, 12 - columns * 2 - (platform ? 3 : 0));

  return (
    <Footer asChild>
      <footer className={cn(footerStyles.root, platform && footerStyles.dockSpace, className)}>
        <div className={cn(footerStyles.inner, contentClassName)}>
          <div className={footerStyles.main}>
            <div
              className={cn(
                footerStyles.brand,
                footerStyles.brandSpan[brandSpan as keyof typeof footerStyles.brandSpan],
              )}
            >
              {footerBrand}
              {footerDescription && <p className={footerStyles.description}>{footerDescription}</p>}
              {footerAction}
            </div>
            {columns > 0 && (
              <FooterNavigation columns={columns} groups={linkGroups} label={navLabel} />
            )}
            {platform && <div className={footerStyles.attribution}>{platform}</div>}
          </div>
          <FooterLegal credit={footerCredit} settings={settings} />
        </div>
      </footer>
    </Footer>
  );
}
