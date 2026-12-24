"use client";

import { useState } from "react";

import { MobileMenu } from "../../navigation/mobile-menu";
import { MenuItems } from "../../navigation/navigation-menu/MenuItems";
import { cn } from "../../styles/cn";
import { Header } from "./Header";
import type { PageHeaderLink, PageHeaderProps } from "./types";
import { useActiveLink } from "./useActiveLink";

const noLinks: readonly PageHeaderLink[] = [];

/**
 * A sticky page bar with one navigation for wide screens and a compact menu for the rest. The app
 * supplies the brand, destinations, controls and copy.
 */
export function PageHeader({
  barClassName,
  brand,
  className,
  closeLabel,
  linkAs,
  links = noLinks,
  menuGroups,
  menuLabel,
  navigationEnd,
  navigationLabel,
  search,
  ...slots
}: PageHeaderProps) {
  const [open, setOpen] = useState(false);
  const active = useActiveLink(links);
  const toItems = (group: readonly PageHeaderLink[]) =>
    group.map(({ current, href, label }) => ({ active: current ?? href === active, href, label }));
  const groups = (menuGroups ?? [{ links }]).filter((group) => group.links.length > 0);
  return (
    <div
      className={cn(
        "sticky top-0 z-[100] mx-auto w-full max-w-[1248px] px-sm pt-s sm:px-lg md:pt-sm",
        className,
      )}
    >
      <Header
        {...slots}
        className={cn(
          "max-xl:[&>div:last-child]:flex-none max-lg:gap-xs max-lg:px-s max-sm:[&_[data-slot=separator]]:hidden",
          barClassName,
        )}
        leading={
          <>
            {groups.length > 0 && (
              <div className={search ? undefined : "xl:hidden"}>
                <MobileMenu
                  align="start"
                  closeLabel={closeLabel}
                  label={menuLabel}
                  onOpenChange={setOpen}
                  open={open}
                  title={navigationLabel}
                >
                  {groups.map((group) => (
                    <div className="flex flex-col gap-xs" key={group.label ?? group.links[0]?.href}>
                      {group.label && (
                        <span
                          aria-hidden="true"
                          className="px-sm text-center text-xs font-semibold text-muted-foreground"
                        >
                          {group.label}
                        </span>
                      )}
                      <MenuItems
                        aria-label={group.label ?? navigationLabel}
                        items={toItems(group.links)}
                        layout="vertical"
                        linkAs={linkAs}
                        onClick={(event) => {
                          if (event.target instanceof Element && event.target.closest("a"))
                            setOpen(false);
                        }}
                      />
                    </div>
                  ))}
                </MobileMenu>
              </div>
            )}
            {brand}
          </>
        }
        navigation={
          !search && (
            <div className="hidden items-center gap-s xl:flex">
              {links.length > 0 && (
                <MenuItems
                  aria-label={navigationLabel}
                  className="justify-center [&_a]:max-w-40 [&_a]:truncate"
                  items={toItems(links)}
                  linkAs={linkAs}
                />
              )}
              {navigationEnd}
            </div>
          )
        }
        search={search}
      />
    </div>
  );
}
