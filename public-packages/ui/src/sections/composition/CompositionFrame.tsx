import { type ReactNode, useId } from "react";

import { Footer } from "../../layout/footer";
import { cn } from "../../styles/cn";

export const shellWidth = "mx-auto w-full max-w-6xl px-md @min-[40rem]:px-xl";
const focusLink =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export type CompositionFrameProps = {
  siteTitle: string;
  title: string;
  home?: string;
  navigation: readonly { id: string; href: string; label: string }[];
  pageId: string;
  embedded?: boolean;
  footer?: string;
  footerLinks?: string;
  footerNavigation?: string;
  children?: ReactNode;
  grouped?: {
    body: ReactNode;
    header?: "standard" | "compact";
    heroHeading: boolean;
  };
};

export function CompositionFrame({
  siteTitle,
  title,
  home,
  navigation,
  pageId,
  embedded,
  footer,
  footerLinks = "Links",
  footerNavigation = "Footer navigation",
  grouped,
  children,
}: CompositionFrameProps) {
  const mainId = useId();
  const Content = embedded ? "section" : "div";
  const PageHeading = embedded ? "h2" : "h1";

  return (
    <>
      <a
        className={cn(
          focusLink,
          "sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-background focus:p-sm",
        )}
        data-slot="skip-link"
        href={`#${mainId}`}
      >
        Skip to content
      </a>
      <header
        className="min-w-0 border-b border-border print:hidden"
        data-page-header={grouped && (grouped.header ?? "standard")}
      >
        <div
          className={cn(
            shellWidth,
            "flex flex-wrap items-center gap-sm @min-[40rem]:justify-between",
            grouped?.header === "compact" ? "py-s" : "py-md",
          )}
        >
          {home ? (
            <a className={cn(focusLink, "max-w-full wrap-break-word font-semibold")} href={home}>
              {siteTitle}
            </a>
          ) : (
            <span className="min-w-0 wrap-anywhere font-semibold">{siteTitle}</span>
          )}
          {navigation.length > 0 && (
            <nav aria-label="Site" className="min-w-0 max-w-full">
              <ul className="flex flex-wrap gap-x-(--spacing-lg) gap-y-(--spacing-sm)">
                {navigation.map(({ id, href, label }) => (
                  <li className="min-w-0 wrap-anywhere" key={id}>
                    <a
                      aria-current={id === pageId ? "page" : undefined}
                      className={cn(
                        focusLink,
                        "wrap-anywhere underline-offset-4 hover:underline aria-[current=page]:underline",
                      )}
                      href={href}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
      <Content
        aria-label={embedded ? title : undefined}
        className={cn(
          !grouped && shellWidth,
          "grid min-w-0 gap-xl",
          !grouped?.heroHeading && "py-xl @min-[40rem]:py-(--spacing-2xl)",
        )}
        id={mainId}
        tabIndex={-1}
      >
        {!grouped?.heroHeading && (
          <PageHeading
            className={cn(
              grouped && shellWidth,
              "wrap-anywhere text-3xl font-semibold tracking-tight @min-[40rem]:text-4xl",
            )}
          >
            {title}
          </PageHeading>
        )}
        {grouped?.body}
        {grouped && children ? (
          <div className={cn(shellWidth, "grid gap-xl")}>{children}</div>
        ) : (
          children
        )}
      </Content>
      {footer && (
        <Footer
          brand={home ? <a href={home}>{siteTitle}</a> : siteTitle}
          className="print:hidden"
          contentClassName={shellWidth}
          description={footer}
          groups={navigation.length ? [{ links: navigation, title: footerLinks }] : []}
          navigationLabel={footerNavigation}
        />
      )}
    </>
  );
}
