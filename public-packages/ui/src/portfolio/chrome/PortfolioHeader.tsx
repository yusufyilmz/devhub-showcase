import { ArrowUpRight, Menu } from "lucide-react";

import { Button } from "../../actions/button";
import { Header } from "../../layout/header";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { HeaderNav } from "./header-nav";
import { headerStyles } from "./styles";
import type { PortfolioHeaderProps, PortfolioLink } from "./types";

function HeaderMenu({
  cta,
  links,
  label,
  menuLabel,
}: {
  cta?: PortfolioHeaderProps["cta"];
  links: readonly PortfolioLink[];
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

/** Keep the same destinations in the desktop nav and the compact menu. */
export function PortfolioHeader({
  brand,
  links,
  labels,
  cta,
  actions,
  contentClassName,
}: PortfolioHeaderProps) {
  return (
    <div className={headerStyles.shell}>
      <div className={contentClassName}>
        <Header
          actions={
            <div className={headerStyles.actions}>
              {cta && (
                <a className={headerStyles.cta} href={cta.href}>
                  {cta.label}
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              )}
              {cta && actions && <span aria-hidden="true" className={headerStyles.divider} />}
              {actions}
              {links.length > 0 && (
                <HeaderMenu
                  cta={cta}
                  label={labels.sections}
                  links={links}
                  menuLabel={labels.menu}
                />
              )}
            </div>
          }
          className={headerStyles.bar}
          context="portfolio"
          leading={brand}
          navigation={links.length > 0 && <HeaderNav label={labels.sections} links={links} />}
        />
      </div>
    </div>
  );
}
