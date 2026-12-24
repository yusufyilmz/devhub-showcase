"use client";

import { useEffect, useState } from "react";

import { Brand } from "../../navigation/brand";
import { MobileMenu } from "../../navigation/mobile-menu";
import { MenuItems } from "../../navigation/navigation-menu/MenuItems";
import { cn } from "../../styles/cn";
import { Header, type HeaderProps } from "./Header";

export type PageHeaderProps = Pick<HeaderProps, "actions" | "context" | "search" | "settings"> & {
  homeHref?: string;
  links?: { href: string; label: string }[];
  navigationLabel: string;
  menuLabel: string;
};

const noLinks: NonNullable<PageHeaderProps["links"]> = [];

/** The MyStudio bar: one set of destinations for the floating bar and its compact menu. */
export function PageHeader({
  homeHref = "/",
  links = noLinks,
  navigationLabel,
  menuLabel,
  context,
  search,
  ...slots
}: PageHeaderProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const sections = links.filter((link) => link.href.startsWith("#"));
    if (!sections.length) {
      setActive(links.find((link) => link.href === window.location.pathname)?.href);
      return;
    }
    const update = () => {
      const visible = sections.filter(
        ({ href }) => document.getElementById(href.slice(1))?.getClientRects().length,
      );
      const current = visible.findLast(
        ({ href }) =>
          (document.getElementById(href.slice(1))?.getBoundingClientRect().top ??
            Number.POSITIVE_INFINITY) <=
          window.innerHeight * 0.35,
      );
      setActive((current ?? visible[0])?.href);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links]);

  const items = links.map((link) => ({ ...link, active: link.href === active }));
  const studio = context === "studio";
  return (
    <div
      className={cn(
        "sticky top-0 z-[100] mx-auto w-full max-w-[1248px] px-sm pt-s sm:px-lg md:pt-sm",
        studio && "admin-masthead",
      )}
    >
      <Header
        {...slots}
        className="max-xl:[&>div:last-child]:flex-none max-lg:gap-xs max-lg:px-s max-sm:[&_[data-slot=separator]]:hidden"
        context={context}
        leading={
          <>
            <div className={search ? undefined : "xl:hidden"}>
              <MobileMenu
                label={menuLabel}
                onOpenChange={setOpen}
                open={open}
                title={navigationLabel}
              >
                <MenuItems
                  aria-label={navigationLabel}
                  items={items}
                  layout="vertical"
                  onClick={(event) => {
                    if (event.target instanceof Element && event.target.closest("a"))
                      setOpen(false);
                  }}
                />
              </MobileMenu>
            </div>
            <Brand
              aria-label="MyStudio"
              className={studio ? "max-lg:[&>span]:hidden" : "max-[560px]:[&>span]:hidden"}
              href={homeHref}
            />
          </>
        }
        navigation={
          !search && (
            <div className="hidden xl:block">
              <MenuItems
                aria-label={navigationLabel}
                className="justify-center [&_a]:max-w-40 [&_a]:truncate"
                items={items}
              />
            </div>
          )
        }
        search={search}
      />
    </div>
  );
}
