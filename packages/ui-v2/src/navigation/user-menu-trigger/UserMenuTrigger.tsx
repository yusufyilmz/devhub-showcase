import type { ComponentProps } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

import { Avatar } from "../../feedback/avatar";

export type UserMenuTriggerLayout = "full" | "compact" | "centered";

export type UserMenuTriggerProps = Omit<ComponentProps<"button">, "children"> & {
  name: string;
  /** Secondary line under the name, such as a plan name. */
  subtitle?: string;
  /** Hides the subtitle even when one is given. */
  showSubtitle?: boolean;
  /** Initials shown when no image is given. */
  initials: string;
  imageSrc?: string;
  layout?: UserMenuTriggerLayout;
};

/** Open the account menu from the user's avatar, name and an optional subtitle. */
export function UserMenuTrigger({
  className,
  name,
  subtitle,
  showSubtitle = true,
  initials,
  imageSrc,
  layout = "full",
  type = "button",
  ...props
}: UserMenuTriggerProps) {
  const withSubtitle = showSubtitle && Boolean(subtitle);
  const compact = layout === "compact";
  const centered = layout === "centered";

  return (
    <button
      className={cn(
        "inline-flex min-w-0 max-w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-foreground outline-none cursor-pointer transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-expanded:bg-muted disabled:pointer-events-none disabled:opacity-50",
        centered && "flex-col text-center",
        className,
      )}
      data-layout={layout}
      data-slot="user-menu-trigger"
      type={type}
      {...props}
    >
      <Avatar alt="" initials={initials} size="sm" src={imageSrc} />
      {compact ? (
        <span className="sr-only">{name}</span>
      ) : (
        <span className={cn("flex min-w-0 flex-col leading-tight", centered && "items-center")}>
          <span className="truncate text-sm font-medium">{name}</span>
          {withSubtitle ? (
            <span className="truncate text-xs text-muted-foreground">{subtitle}</span>
          ) : null}
        </span>
      )}
      {compact ? null : (
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      )}
    </button>
  );
}
