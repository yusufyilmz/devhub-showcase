import type { ComponentProps } from "react";

import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "../../actions/button";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { safeLink } from "../../utils/safe-link";

export type ItemContentProps = ComponentProps<"div"> & {
  /** Short label such as a role, category or name. Omit to hide it. */
  value?: string;
  /** Date range or other timing text. Omit to hide it. */
  period?: string;
  /** Body copy. Blank lines start a new paragraph. */
  body: string;
  /** Short bullet lines, such as deliverables or results. */
  details?: string[];
  /** Destination for the closing link. Unsafe URLs are not rendered. */
  href?: string;
  /** Visible label for the link. Defaults to "Read more". */
  linkLabel?: string;
  /** Render the body as a blockquote. */
  quote?: boolean;
};

/** Reusable item text: a value, metadata line, body, details and an optional link. */
export function ItemContent({
  value,
  period,
  body,
  details,
  href,
  linkLabel = "Read more",
  quote = false,
  className,
  ...props
}: ItemContentProps) {
  const paragraphs = body.split(/\n\s*\n/).filter(Boolean);
  const prose = paragraphs.map((paragraph, index) => (
    <Typography
      as="p"
      className="text-base leading-relaxed text-muted-foreground"
      // biome-ignore lint/suspicious/noArrayIndexKey: paragraphs are split from text in order; the text has no stable id.
      key={index}
      variant="inherit"
    >
      {paragraph}
    </Typography>
  ));

  return (
    <div className={cn("grid gap-sm", className)} data-slot="item-content" {...props}>
      {value && (
        <Typography as="p" className="text-lg font-semibold text-primary" variant="inherit">
          {value}
        </Typography>
      )}
      {period && (
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {period}
        </Typography>
      )}
      {quote ? (
        <blockquote className="border-l-2 border-border pl-(--spacing-sm) italic">
          {prose}
        </blockquote>
      ) : (
        <div className="grid gap-sm">{prose}</div>
      )}
      {details && details.length > 0 && (
        <ul className="grid list-disc gap-1 pl-5 text-sm text-muted-foreground">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
      {href && safeLink(href) && (
        <a className={cn(buttonVariants({ variant: "link" }), "justify-self-start")} href={href}>
          {linkLabel}
          <ArrowUpRight aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
