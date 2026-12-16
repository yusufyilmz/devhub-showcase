// Colors mix the theme's own tokens, so the bar follows every palette and dark mode.
export const headerStyles = {
  actions:
    "site-navigation-actions flex min-w-0 max-w-full shrink-0 items-center justify-end gap-2",
  /** Without links the bar is brand + actions, so the actions go to the far end. */
  actionsOnly: "col-start-3 ms-auto justify-self-end @max-[1000px]:col-start-auto",
  /** Per-alignment layout of the bar: brand, links, actions. */
  align: {
    center:
      "grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @max-[1000px]:grid-cols-[minmax(0,1fr)_auto]",
    end: "flex [&>nav]:ms-auto",
    start: "flex [&>nav]:me-auto",
  },
  /** The floating bar. */
  bar: "site-navigation-inner relative min-h-14 w-full items-center justify-between gap-md rounded-2xl border border-foreground/[0.07] bg-card/65 ps-4 pe-2.5 backdrop-blur-2xl shadow-[0_8px_30px_-12px_color-mix(in_srgb,var(--foreground)_18%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--background)_90%,transparent)] @max-[760px]:gap-2 @max-[760px]:ps-3 @max-[760px]:pe-2",
  brand: "flex min-w-0 items-center gap-x-4 gap-y-2",
  cta: "@max-[760px]:hidden inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-foreground/10 bg-card/70 px-3.5 text-[13px] font-medium whitespace-nowrap text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))] no-underline! shadow-[0_1px_2px_color-mix(in_srgb,var(--foreground)_6%,transparent)] transition-all hover:border-primary/30 hover:bg-card hover:text-primary [&>svg]:shrink-0",
  divider: "mx-1 h-5 w-px shrink-0 bg-foreground/10 @max-[760px]:hidden",
  dropdown: "site-navigation-dropdown z-[120] w-[min(18rem,calc(100vw-24px))]",
  dropdownHeading:
    "site-navigation-dropdown-heading px-sm pt-sm pb-xs text-xs text-muted-foreground",
  /** Default width of the bar; pages pass "contentClassName" to line it up with their content. */
  frame:
    "mx-auto w-[min(var(--home-width,1200px),calc(100%-5rem))] @max-[1000px]:w-[calc(100%-3.25rem)] @max-[760px]:w-[calc(100%-1.5rem)]",
  hairline:
    "pointer-events-none absolute inset-x-10 -bottom-px h-px bg-linear-to-r from-transparent via-primary/30 to-transparent",
  link: "relative block rounded-lg px-3 py-1.5 text-[13px] tracking-[-0.01em] whitespace-nowrap text-foreground/55 no-underline! transition-colors hover:bg-foreground/[0.04] hover:text-foreground",
  linkActive:
    "bg-primary/[0.09] font-medium text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))] hover:bg-primary/[0.09] hover:text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))]",
  links: "site-navigation-links flex min-w-0 items-center gap-0.5 @max-[1000px]:hidden",
  linksAlign: {
    center: "justify-center",
    end: "justify-end",
    start: "justify-start",
  },
  menu: "site-navigation-menu hidden @max-[1000px]:block",
  menuCta: "font-medium text-primary min-[761px]:hidden",
  menuTrigger: "size-9 rounded-[10px] border border-foreground/10 bg-card! text-foreground!",
  shell: "site-navigation @container sticky top-0 z-[100] pt-3",
} as const;
