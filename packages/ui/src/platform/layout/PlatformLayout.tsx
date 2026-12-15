import { getMessages } from "@shared/i18n";
import { cn } from "@shared/theme/cn";

import { SkipLink } from "../../navigation/skip-link";
import { PlatformFooter } from "./PlatformFooter";
import { PlatformHeader } from "./PlatformHeader";
import type { PlatformLayoutProps } from "./types";

/** Product pages own their content. The document providers live in PageShell. */
export function PlatformLayout({
  children,
  className,
  contentId = "platform-content",
  createHref,
  footerLanguage,
  locale = "en",
  mainClassName,
  showFooter = true,
  ...header
}: PlatformLayoutProps) {
  return (
    <div className={cn("flex min-h-svh flex-col text-foreground", className)} data-page="platform">
      <SkipLink href={`#${contentId}`}>{getMessages(locale).home.homePage.skipToContent}</SkipLink>
      <PlatformHeader {...header} locale={locale} />
      <main className={cn("flex-1", mainClassName)} id={contentId} tabIndex={-1}>
        {children}
      </main>
      {showFooter && (
        <PlatformFooter
          action={header.action}
          createHref={createHref}
          footerLanguage={footerLanguage}
          locale={locale}
        />
      )}
    </div>
  );
}
