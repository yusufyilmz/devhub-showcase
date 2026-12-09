import type { ReactNode } from "react";

import { cn } from "cn";

import type { Locale, Messages } from "@mezatonline/i18n";

import { AuctionGuide } from "../../views/auctions/guide";
import { SiteHeader } from "../header/site-header";
import { PageFooter } from "./page-footer";
import { shellWidthClassName } from "./shell-layout";

export function PageLayout({
  account,
  children,
  locale,
  messages,
  notifications,
  signedIn = false,
  variant = "marketplace",
  width = "full",
}: {
  account?: ReactNode;
  children: ReactNode;
  locale: Locale;
  messages: Messages;
  notifications?: ReactNode;
  signedIn?: boolean;
  variant?: "marketplace" | "auth" | "admin" | "immersive";
  width?: "content" | "full";
}) {
  return (
    <div
      className="relative isolate flex min-h-dvh flex-col"
      data-shell={variant}
      data-slot="background"
    >
      <SiteHeader
        account={account}
        compact={variant !== "marketplace"}
        locale={locale}
        messages={messages}
        notifications={notifications}
        signedIn={signedIn}
      />
      <main
        className={cn(
          "min-w-0 flex-1 scroll-mt-20 [&_form]:scroll-mt-20 [&_section]:scroll-mt-20",
          width === "content" && shellWidthClassName,
        )}
        id="main-content"
        tabIndex={-1}
      >
        {children}
      </main>
      {variant === "marketplace" && (
        <>
          <AuctionGuide labels={messages.auctionGuide} locale={locale} signedIn={signedIn} />
          <PageFooter locale={locale} messages={messages} />
        </>
      )}
    </div>
  );
}
