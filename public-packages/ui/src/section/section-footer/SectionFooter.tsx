import type { ReactNode } from "react";

import { Separator } from "../../layout/separator";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type SectionFooterLayout = "inline" | "stacked";

export interface SectionFooterProps {
  /** Buttons or links that continue from the section. */
  actions?: ReactNode;
  className?: string;
  /** Layout for the supporting text and actions. `inline` places them side by side on wide screens. */
  layout?: SectionFooterLayout;
  /** Optional list of related links, rendered below the supporting text and actions. */
  links?: ReactNode;
  /** Rule above the footer. Defaults to shown. */
  showDivider?: boolean;
  /** A short sentence that invites the next step. */
  supportingText?: ReactNode;
}

const rowClasses = {
  inline: "flex-row flex-wrap items-center justify-between",
  stacked: "flex-col items-stretch",
} satisfies Record<SectionFooterLayout, string>;

/** Close a section with supporting text, actions and optional links. */
export function SectionFooter({
  actions,
  className,
  layout = "inline",
  links,
  showDivider = true,
  supportingText,
}: SectionFooterProps) {
  const inline = layout === "inline";
  return (
    <footer className={cn("flex min-w-0 flex-col gap-lg", className)} data-layout={layout}>
      {showDivider && <Separator className="shrink opacity-70" decorative />}
      {(supportingText || actions) && (
        <div className={cn("flex min-w-0 gap-lg", rowClasses[layout])}>
          {supportingText && (
            <Typography
              as="p"
              className={cn(
                "m-0 min-w-0 text-base leading-6 text-muted-foreground wrap-anywhere",
                inline && "flex-1",
              )}
              variant="inherit"
            >
              {supportingText}
            </Typography>
          )}
          {actions && <div className="flex min-w-0 flex-wrap items-center gap-sm">{actions}</div>}
        </div>
      )}
      {links}
    </footer>
  );
}
