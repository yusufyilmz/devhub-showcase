import NextLink from "next/link";

import { ArrowUpRight } from "lucide-react";

import { DecorativeIcon } from "../../icons/DecorativeIcon";
import { cn } from "../../styles/cn";
import type { LinkProps, LinkVariant } from "./types";

const linkVariants = {
  default: "text-primary underline decoration-current/55 hover:decoration-current",
  muted:
    "text-muted-foreground underline decoration-current/55 hover:text-foreground hover:decoration-current",
  plain: "text-foreground no-underline hover:text-primary hover:underline",
} satisfies Record<LinkVariant, string>;

const externalDestination = /^(?:[a-z][a-z\d+.-]*:|[/\\]{2})/i;

/** Match the surrounding text size and use Next.js navigation for local routes. */
export function Link({
  children,
  className,
  download,
  href,
  icon,
  prefetch,
  rel,
  replace,
  scroll,
  showExternalIcon,
  target,
  variant = "default",
  ...props
}: LinkProps) {
  const destination = href.trim();
  const external = externalDestination.test(destination);
  const native =
    external || destination.startsWith("#") || (download != null && download !== false);
  const linkProps = {
    ...props,
    className: cn(
      "rounded-xs underline-offset-4 outline-none transition-colors motion-duration-fast motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      linkVariants[variant],
      className,
    ),
    "data-slot": "link",
    download,
    href: destination,
    rel:
      target?.toLowerCase() === "_blank"
        ? [...new Set([...(rel?.match(/\S+/g) ?? []), "noopener", "noreferrer"])].join(" ")
        : rel,
    target,
  };
  const content = (
    <>
      {icon ? (
        <DecorativeIcon
          className="me-[0.35em] inline-block size-[1.1em] align-[-0.2em]"
          icon={icon}
        />
      ) : null}
      {children}
      {external && showExternalIcon ? (
        <ArrowUpRight
          aria-hidden="true"
          className="ms-[0.2em] inline-block size-[0.9em] align-[-0.1em]"
        />
      ) : null}
    </>
  );

  return native ? (
    <a {...linkProps}>{content}</a>
  ) : (
    <NextLink {...linkProps} prefetch={prefetch} replace={replace} scroll={scroll}>
      {content}
    </NextLink>
  );
}
