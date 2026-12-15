import type { ComponentProps } from "react";

import { ChevronDown } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { AccountIdentity } from "../account-identity";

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
    <Button
      className={cn(
        "inline-flex min-w-0 max-w-full items-center gap-s rounded-lg px-s py-xs text-left text-foreground outline-none cursor-pointer transition-colors motion-duration-fast hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-expanded:bg-muted disabled:pointer-events-none disabled:opacity-50",
        centered && "flex-col rounded-none p-sm text-center",
        className,
      )}
      data-layout={layout}
      data-slot="user-menu-trigger"
      type={type}
      unstyled
      {...props}
    >
      <AccountIdentity
        avatar={{ className: centered ? "size-16 text-2xl" : undefined, initials, src: imageSrc }}
        className={centered ? "items-center gap-xs" : undefined}
        compact={compact}
        name={name}
        nameClassName={centered ? "text-lg leading-tight font-semibold" : "leading-normal"}
        subtitle={withSubtitle ? subtitle : undefined}
        trailing={
          !centered && (
            <ChevronDown aria-hidden="true" className="size-6 shrink-0 text-muted-foreground" />
          )
        }
      />
    </Button>
  );
}
