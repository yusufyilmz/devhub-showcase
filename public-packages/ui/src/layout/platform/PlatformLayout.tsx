import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Brand } from "../../navigation/brand";
import { SkipLink } from "../../navigation/skip-link";
import { ThemeToggle, type ThemeToggleOptions } from "../../navigation/theme-toggle";
import { cn } from "../../styles/cn";
import type { BackgroundProps } from "../background/types";
import { PageFooter, type PageFooterPlatformProps } from "../footer";
import { PageHeader } from "../header/PageHeader";
import type { PageHeaderProps } from "../header/types";
import { PageMain } from "../page-shell/PageMain";

const defaultLabels = {
  closeMenu: "Close menu",
  menu: "Open navigation",
  myStudio: "My studio",
  navigation: "Main navigation",
  signIn: "Sign in",
  skip: "Skip to content",
  switchToDark: "Switch to dark theme",
  switchToLight: "Switch to light theme",
};

export type PlatformLayoutProps = Pick<PageHeaderProps, "links"> &
  Pick<PageFooterPlatformProps, "createHref" | "footerGroups" | "footerLabels" | "homeHref"> & {
    accountMenu?: ReactNode;
    action?: { href: string; signedIn: boolean };
    /** Any `Background` settings, drawn across the window behind this page. */
    background?: BackgroundProps;
    children: ReactNode;
    className?: string;
    companionLabels?: ThemeToggleOptions["companionLabels"];
    contentId?: string;
    footerLanguage?: ReactNode;
    headerLanguage?: ReactNode;
    labels?: Partial<typeof defaultLabels>;
    mainClassName?: string;
    showFooter?: boolean;
  };

/** Product pages own their content. The document providers live in PageShell. */
export function PlatformLayout({
  accountMenu,
  action,
  background,
  children,
  className,
  companionLabels,
  contentId = "platform-content",
  createHref,
  footerGroups,
  footerLabels,
  footerLanguage,
  headerLanguage,
  homeHref = "/",
  labels,
  links,
  mainClassName,
  showFooter = true,
}: PlatformLayoutProps) {
  const copy = { ...defaultLabels, ...labels };
  return (
    <div className={cn("flex min-h-svh flex-col text-foreground", className)} data-page="platform">
      <SkipLink href={`#${contentId}`}>{copy.skip}</SkipLink>
      <PageHeader
        actions={
          <>
            {action && (
              <Button
                className={accountMenu ? "max-md:hidden" : undefined}
                href={action.href}
                size="lg"
                variant="outline"
              >
                {action.signedIn ? copy.myStudio : copy.signIn}
                <ArrowUpRight aria-hidden="true" size={14} />
              </Button>
            )}
            {accountMenu}
          </>
        }
        brand={
          <Brand aria-label="MyStudio" className="max-[560px]:[&>span]:hidden" href={homeHref} />
        }
        closeLabel={copy.closeMenu}
        context="public"
        links={links}
        menuLabel={copy.menu}
        navigationLabel={copy.navigation}
        settings={
          <>
            {headerLanguage && <div className="hidden md:block">{headerLanguage}</div>}
            <ThemeToggle
              companionLabels={companionLabels}
              labels={{ dark: copy.switchToDark, light: copy.switchToLight }}
            />
          </>
        }
      />
      <PageMain
        background={background}
        className={cn("block flex-1 p-0", mainClassName)}
        id={contentId}
        width="full"
      >
        {children}
      </PageMain>
      {showFooter && (
        <PageFooter
          createHref={createHref}
          footerGroups={footerGroups}
          footerLabels={footerLabels}
          homeHref={homeHref}
          language={footerLanguage}
          variant="platform"
        />
      )}
    </div>
  );
}
