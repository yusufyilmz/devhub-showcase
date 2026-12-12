const menuItem =
  "min-h-10 gap-3 rounded-xl px-3 py-[7px] wrap-anywhere [&_svg:not([class*='size-'])]:size-[17px]";

export const profileMenuStyles = {
  avatar:
    "profile-menu-avatar grid size-8 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,var(--card))] text-xs leading-none font-bold text-foreground",
  avatarLarge:
    "profile-menu-avatar grid size-[72px] shrink-0 place-items-center rounded-full bg-muted text-[26px] leading-none font-normal text-muted-foreground",
  heading:
    "px-2.5 pt-1.5 pb-0.5 text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase",
  identity: "grid justify-items-center gap-2.5 px-3 pt-5 pb-4 text-center",
  item: `${menuItem} focus:bg-[color-mix(in_srgb,var(--primary)_12%,var(--popover))] focus:text-primary`,
  name: "grid min-w-0 gap-0.5 [&_>_span]:truncate [&_>_span]:text-xs [&_>_span]:whitespace-nowrap [&_>_span]:text-muted-foreground",
  panel:
    "z-[120] w-[min(18rem,calc(100vw-24px))] min-w-0 max-w-(--radix-dropdown-menu-content-available-width) rounded-[calc(26px*var(--radius-scale,1))] border-border bg-popover bg-[radial-gradient(ellipse_125%_225px_at_top,color-mix(in_srgb,var(--primary)_28%,transparent),transparent)] p-1.5 text-foreground shadow-[0_16px_44px_color-mix(in_srgb,var(--foreground)_18%,transparent)] motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none",
  separator: "m-1",
  signOut: menuItem,
  trigger:
    "profile-menu-trigger relative size-[40px] shrink-0 rounded-full border border-border bg-card p-[3px] text-primary shadow-none hover:border-primary data-[state=open]:border-primary pointer-coarse:min-h-0 pointer-coarse:min-w-0 pointer-coarse:after:absolute pointer-coarse:after:-inset-[3px] pointer-coarse:after:rounded-full [&_.profile-menu-avatar]:size-[32px] [&_.profile-menu-avatar]:text-[12px]",
  triggerFull:
    "profile-menu-trigger flex shrink-0 items-center gap-(--spacing-s) rounded-lg px-(--spacing-s) py-(--spacing-xs) text-left outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-muted",
  triggerText: "grid min-w-0 text-left leading-snug",
} as const;
