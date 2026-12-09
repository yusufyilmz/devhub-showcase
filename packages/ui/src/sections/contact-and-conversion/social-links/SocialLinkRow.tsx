import "./social-link-row.css";

import { safeLink } from "@shared/utils";

import { Card } from "../../../cards";

export type SocialLinkRowProps = {
  title: string;
  body?: string;
  domain?: string;
  href: string;
  initial: string;
  layout?: "wide" | "narrow";
};

export function SocialLinkRow({
  title,
  body,
  domain,
  href,
  initial,
  layout = "wide",
}: SocialLinkRowProps) {
  if (!safeLink(href)) return null;

  return (
    <Card asChild className="social-link-row" interaction="static" layout="plain">
      <a data-layout={layout} href={href}>
        <span aria-hidden="true" className="social-link-row-mark">
          {initial}
        </span>
        <span className="grid min-w-0 gap-xs">
          <span className="social-link-row-title">{title}</span>
          {body && <span className="text-sm text-muted-foreground">{body}</span>}
          {domain && <span className="font-mono text-xs font-medium text-primary">{domain}</span>}
        </span>
        <span aria-hidden="true" className="social-link-row-arrow" />
      </a>
    </Card>
  );
}
