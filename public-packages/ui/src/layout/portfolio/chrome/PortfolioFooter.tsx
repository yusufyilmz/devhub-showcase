import { Wordmark } from "../../../navigation/brand";
import { cn } from "../../../styles/cn";
import { getNameInitials } from "../../../utils/initials";
import { Footer } from "../../footer";
import type { PortfolioFooterProps } from "./types";

/** The shared footer derives contact links from the supplied public fields. */
export function PortfolioFooter({
  profile,
  labels,
  links,
  contentClassName,
  platform,
  className,
}: PortfolioFooterProps) {
  const initials = getNameInitials(profile.name);
  return (
    <Footer
      brand={
        <a
          aria-label={`${initials} · ${profile.name}`}
          className="no-underline! hover:opacity-80"
          href="#main-content"
        >
          <Wordmark className="leading-none" initials={initials} size="lg" />
        </a>
      }
      className={cn(
        "border-t border-border/70 bg-card px-0 md:px-0 print:hidden [&_a]:rounded-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-ring",
        platform &&
          "pb-[calc(10.5rem+env(safe-area-inset-bottom))] md:pb-[calc(10.5rem+env(safe-area-inset-bottom))] lg:pb-0",
        className,
      )}
      contentClassName={cn("mx-auto", contentClassName)}
      explore={links}
      labels={labels}
      platform={platform}
      profile={profile}
      viewport="responsive"
    />
  );
}
