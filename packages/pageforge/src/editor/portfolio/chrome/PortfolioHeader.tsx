import { cn } from "cn";
import { ArrowUpRight, Menu } from "lucide-react";

import { getNameInitials } from "@internal/types/portfolio";
import { Brand } from "@mydevstudio/ui/brand";
import { Button } from "@mydevstudio/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@mydevstudio/ui/dropdown-menu";
import { Wordmark } from "@mydevstudio/ui/wordmark";

import { HeaderNav } from "./header-nav";
import type { HeaderLink, HeaderOptions } from "./header-types";
import { headerStyles } from "./styles";

function HeaderMenu({
  cta,
  links,
  label,
  menuLabel,
}: {
  cta?: HeaderOptions["cta"];
  links: readonly HeaderLink[];
  label: string;
  menuLabel: string;
}) {
  return (
    <div className={headerStyles.menu}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label={menuLabel}
            className={headerStyles.menuTrigger}
            presentation="icon"
            size="sm"
            variant="ghost"
          >
            <Menu aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={headerStyles.dropdown}
          collisionPadding={12}
          sideOffset={10}
        >
          <DropdownMenuLabel className={headerStyles.dropdownHeading}>{label}</DropdownMenuLabel>
          {links.map(({ href, label: text }) => (
            <DropdownMenuItem asChild key={href}>
              <a href={href}>{text}</a>
            </DropdownMenuItem>
          ))}
          {cta && (
            <DropdownMenuItem asChild className={headerStyles.menuCta}>
              <a href={cta.href}>
                {cta.label}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

/**
 * Shared site header. `platform` leads with the MyDevStudio brand; `user` leads with the page
 * owner's wordmark. `align` places the links next to the brand, in the middle, or next to the
 * actions. On narrow screens the links move into a menu.
 */
export function PortfolioHeader({
  variant,
  align = "center",
  profile,
  homeHref = "#",
  brand,
  links = [],
  activeHref,
  cta,
  actions,
  navigationLabel = "Main navigation",
  menuLabel = "Open navigation",
  className,
  contentClassName,
}: HeaderOptions) {
  const kind = variant ?? (profile && !brand ? "user" : "platform");
  const leading =
    brand ??
    (kind === "user" && profile ? (
      <a
        aria-label={profile.name}
        className="brand-mark rounded-sm no-underline! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        href={homeHref}
      >
        <Wordmark
          className="text-[32px] leading-none font-[750] tracking-[-0.12em]"
          initials={getNameInitials(profile.name)}
        />
      </a>
    ) : (
      <Brand href="/" />
    ));
  return (
    <header className={cn(headerStyles.shell, className)} data-align={align} data-variant={kind}>
      <div className={cn(headerStyles.frame, contentClassName)}>
        <div className={cn(headerStyles.bar, headerStyles.align[align])}>
          <span aria-hidden="true" className={headerStyles.hairline} />
          <div className={headerStyles.brand}>{leading}</div>
          {links.length > 0 && (
            <HeaderNav
              activeHref={activeHref}
              align={align}
              label={navigationLabel}
              links={links}
            />
          )}
          <div className={cn(headerStyles.actions, links.length === 0 && headerStyles.actionsOnly)}>
            {cta && (
              <a
                className={headerStyles.cta}
                href={cta.href}
                rel={cta.external ? "noopener noreferrer" : undefined}
                target={cta.external ? "_blank" : undefined}
              >
                {cta.label}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            )}
            {cta && actions && <span aria-hidden="true" className={headerStyles.divider} />}
            {actions}
            {links.length > 0 && (
              <HeaderMenu cta={cta} label={navigationLabel} links={links} menuLabel={menuLabel} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
