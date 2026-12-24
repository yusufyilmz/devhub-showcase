import { PageMain } from "../../layout/page-shell/PageMain";
import { SkipLink } from "../../navigation/skip-link";
import { cn } from "../../styles/cn";
import { PlatformFooter } from "./PlatformFooter";
import { PlatformHeader } from "./PlatformHeader";
import type { PlatformLayoutProps } from "./types";

/** Product pages own their content. The document providers live in PageShell. */
export function PlatformLayout({
  background,
  children,
  className,
  contentId = "platform-content",
  createHref,
  footerGroups,
  footerLanguage,
  footerLabels,
  homeHref,
  mainClassName,
  showFooter = true,
  ...header
}: PlatformLayoutProps) {
  return (
    <div className={cn("flex min-h-svh flex-col text-foreground", className)} data-page="platform">
      <SkipLink href={`#${contentId}`}>{header.labels?.skip ?? "Skip to content"}</SkipLink>
      <PlatformHeader {...header} homeHref={homeHref} />
      <PageMain
        background={background}
        className={cn("block flex-1 p-0", mainClassName)}
        id={contentId}
        width="full"
      >
        {children}
      </PageMain>
      {showFooter && (
        <PlatformFooter
          createHref={createHref}
          footerGroups={footerGroups}
          footerLabels={footerLabels}
          footerLanguage={footerLanguage}
          homeHref={homeHref}
        />
      )}
    </div>
  );
}
