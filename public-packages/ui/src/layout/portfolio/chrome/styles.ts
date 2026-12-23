// Colors mix the theme's own tokens, so the bar follows every palette and dark mode.
export const headerStyles = {
  actions:
    "site-navigation-actions flex min-w-0 max-w-full shrink-0 items-center justify-end gap-2",
  bar: "site-navigation-inner w-full gap-md border border-foreground/[0.07] bg-card/65 ps-4 pe-2.5 backdrop-blur-2xl @max-[760px]:gap-2 @max-[760px]:ps-3 @max-[760px]:pe-2",
  cta: "@max-[760px]:hidden inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-foreground/10 bg-card/70 px-3.5 text-[13px] font-medium whitespace-nowrap text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))] no-underline! shadow-[0_1px_2px_color-mix(in_srgb,var(--foreground)_6%,transparent)] transition-all hover:border-primary/30 hover:bg-card hover:text-primary [&>svg]:shrink-0",
  divider: "mx-1 h-5 w-px shrink-0 bg-foreground/10 @max-[760px]:hidden",
  dropdown: "site-navigation-dropdown z-[120] w-[min(18rem,calc(100vw-24px))]",
  dropdownHeading:
    "site-navigation-dropdown-heading px-sm pt-sm pb-xs text-xs text-muted-foreground",
  link: "relative block rounded-lg px-3 py-1.5 text-[13px] tracking-[-0.01em] whitespace-nowrap text-foreground/55 no-underline! transition-colors hover:bg-foreground/[0.04] hover:text-foreground",
  linkActive:
    "bg-primary/[0.09] font-medium text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))] hover:bg-primary/[0.09] hover:text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))]",
  links:
    "site-navigation-links flex min-w-0 items-center justify-center gap-0.5 @max-[1000px]:hidden",
  menu: "site-navigation-menu hidden @max-[1000px]:block",
  menuCta: "font-medium text-primary min-[761px]:hidden",
  menuTrigger: "size-9 rounded-[10px] border border-foreground/10 bg-card! text-foreground!",
  shell: "site-navigation @container sticky top-0 z-[100] pt-3",
} as const;
