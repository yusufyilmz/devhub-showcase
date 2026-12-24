import type { ReactNode } from "react";

import { Brand } from "../../navigation/brand";
import { SkipLink } from "../../navigation/skip-link";
import { ThemeToggle, type ThemeToggleOptions } from "../../navigation/theme-toggle";
import { PageFooter, type PageFooterPlatformProps } from "../footer";
import { PageHeader } from "../header/PageHeader";
import type { PageHeaderProps } from "../header/types";

const defaultLabels = {
  closeMenu: "Close menu",
  navigation: "Studio navigation",
  skip: "Skip to content",
  switchToDark: "Switch to dark theme",
  switchToLight: "Switch to light theme",
};

export type StudioLayoutProps = Pick<PageHeaderProps, "links" | "search"> &
  Pick<PageFooterPlatformProps, "footerGroups" | "footerLabels" | "homeHref"> & {
    children: ReactNode;
    companionLabels?: ThemeToggleOptions["companionLabels"];
    /** Studio screens provide their own main landmark with this id. */
    contentId?: string;
    footerLanguage?: ReactNode;
    labels?: Partial<typeof defaultLabels>;
    showFooter?: boolean;
    /** Account and workspace controls at the end of the header. */
    tools?: ReactNode;
  };

/** The signed-in workspace. Pass only the links this member may open. */
export function StudioLayout({
  children,
  companionLabels,
  contentId = "admin-content",
  footerGroups,
  footerLabels,
  footerLanguage,
  homeHref = "/",
  labels,
  links,
  search,
  showFooter = true,
  tools,
}: StudioLayoutProps) {
  const copy = { ...defaultLabels, ...labels };
  return (
    <div
      className="admin-shell [--studio-masthead-height:calc(4.5rem+1px)] [&_input:not([type=checkbox])]:w-full [&_input:not([type=checkbox])]:min-w-0 [&_input:not([type=checkbox])]:rounded-lg [&_input:not([type=checkbox])]:border [&_input:not([type=checkbox])]:border-border [&_input:not([type=checkbox])]:bg-[color-mix(in_srgb,var(--background)_70%,transparent)] [&_input:not([type=checkbox])]:px-[13px] [&_input:not([type=checkbox])]:py-[11px] [&_input:not([type=checkbox])]:font-[13px/1.7_var(--font-geist-sans),sans-serif] [&_input:not([type=checkbox])]:text-foreground [&_input:not([type=checkbox])]:outline-offset-1 [&_textarea]:min-h-[118px] [&_textarea]:w-full [&_textarea]:min-w-0 [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-border [&_textarea]:bg-[color-mix(in_srgb,var(--background)_70%,transparent)] [&_textarea]:px-[13px] [&_textarea]:py-[11px] [&_textarea]:font-[13px/1.7_var(--font-geist-sans),sans-serif] [&_textarea]:text-foreground [&_textarea]:outline-offset-1 [&_select]:h-auto [&_select]:min-h-10 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-border [&_select]:bg-[color-mix(in_srgb,var(--background)_70%,transparent)] [&_select]:px-[13px] [&_select]:py-2 [&_select]:font-[13px/1.7_var(--font-geist-sans),sans-serif] [&_select]:text-foreground [&_select]:outline-offset-1 [&_select:has(+svg)]:pe-8 [&_input:focus]:border-primary [&_textarea:focus]:border-primary [&_select:focus]:border-primary min-h-svh has-[[data-page-background]]:isolate bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_4%,transparent),transparent_50%),var(--background)]"
      data-page="studio"
    >
      <SkipLink href={`#${contentId}`}>{copy.skip}</SkipLink>
      <PageHeader
        actions={tools}
        brand={<Brand aria-label="MyStudio" className="max-lg:[&>span]:hidden" href={homeHref} />}
        closeLabel={copy.closeMenu}
        context="studio"
        links={links}
        menuLabel={copy.navigation}
        navigationLabel={copy.navigation}
        search={search}
        settings={
          <ThemeToggle
            companionLabels={companionLabels}
            labels={{ dark: copy.switchToDark, light: copy.switchToLight }}
          />
        }
      />
      {children}
      {showFooter && (
        <PageFooter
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
