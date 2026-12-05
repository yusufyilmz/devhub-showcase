import "../chrome.css";

import { Slot } from "@radix-ui/react-slot";
import { cn } from "cn";
import { ArrowUpRight, Menu } from "lucide-react";

import { Button } from "../../buttons/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../components/dropdown-menu";
import { Brand, Wordmark } from "../brand";
import { HeaderNav } from "./header-nav";
import { headerStyles } from "./styles";
import type { HeaderLink, HeaderOptions } from "./types";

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
            size="icon-sm"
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
export function Header({
  variant,
  align = "center",
  profile,
  homeHref = "#",
  asChild = false,
  children,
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
  if (asChild) return <Slot>{children}</Slot>;
  const kind = variant ?? (profile && !brand ? "user" : "platform");
  const leading =
    brand ??
    (kind === "user" && profile ? <Wordmark href={homeHref} name={profile.name} /> : <Brand />);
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
