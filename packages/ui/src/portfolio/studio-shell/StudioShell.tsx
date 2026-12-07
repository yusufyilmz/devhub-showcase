import "../../styles/portfolio/portfolio.css";

import type { ReactNode } from "react";

import { getMessages, type Locale } from "@shared/i18n";

import { Brand } from "../../navigation/brand";
import { Header, SkipLink } from "../../navigation/header";
import { HomeFooter } from "../../sections/home-section";

export function StudioShell({
  children,
  contentId = "studio-content",
  locale = "en",
  tools,
  showFooter = true,
}: {
  children: ReactNode;
  contentId?: string;
  locale?: Locale;
  tools?: ReactNode;
  showFooter?: boolean;
}) {
  const labels = getMessages(locale).studio.shell;
  const home = locale === "tr" ? "/tr" : "/";
  return (
    <div className="admin-shell [--studio-masthead-height:calc(4.5rem+1px)] [&_input:not([type=checkbox])]:w-full [&_input:not([type=checkbox])]:min-w-0 [&_input:not([type=checkbox])]:rounded-lg [&_input:not([type=checkbox])]:border [&_input:not([type=checkbox])]:border-border [&_input:not([type=checkbox])]:bg-[color-mix(in_srgb,var(--background)_70%,transparent)] [&_input:not([type=checkbox])]:px-[13px] [&_input:not([type=checkbox])]:py-[11px] [&_input:not([type=checkbox])]:font-[13px/1.7_var(--font-geist-sans),sans-serif] [&_input:not([type=checkbox])]:text-foreground [&_input:not([type=checkbox])]:outline-offset-1 [&_textarea]:min-h-[118px] [&_textarea]:w-full [&_textarea]:min-w-0 [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-border [&_textarea]:bg-[color-mix(in_srgb,var(--background)_70%,transparent)] [&_textarea]:px-[13px] [&_textarea]:py-[11px] [&_textarea]:font-[13px/1.7_var(--font-geist-sans),sans-serif] [&_textarea]:text-foreground [&_textarea]:outline-offset-1 [&_select]:h-auto [&_select]:min-h-10 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-border [&_select]:bg-[color-mix(in_srgb,var(--background)_70%,transparent)] [&_select]:px-[13px] [&_select]:py-2 [&_select]:font-[13px/1.7_var(--font-geist-sans),sans-serif] [&_select]:text-foreground [&_select]:outline-offset-1 [&_select:has(+svg)]:pe-8 [&_input:focus]:border-primary [&_textarea:focus]:border-primary [&_select:focus]:border-primary min-h-svh bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_4%,transparent),transparent_50%),var(--background)]">
      <SkipLink href={`#${contentId}`}>{labels.skip}</SkipLink>
      <Header
        actions={tools}
        brand={
          <>
            <Brand />
            <span className="hidden text-xs text-muted-foreground lg:inline">{labels.title}</span>
          </>
        }
        className="admin-masthead"
        links={[
          { href: "/studio", label: labels.workspace },
          { href: `${home}#examples`, label: labels.examples },
          { href: `${home}#questions`, label: labels.help },
        ]}
        navigationLabel={labels.navigation}
        variant="platform"
      />
      {children}
      {showFooter && (
        <HomeFooter
          action={{ href: "/studio", label: labels.open, signedIn: true }}
          locale={locale}
        />
      )}
    </div>
  );
}
