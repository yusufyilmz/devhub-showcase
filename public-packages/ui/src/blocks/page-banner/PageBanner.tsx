import { Card } from "../../cards/card";
import { PageHeading } from "../../typography/page-heading";
import type { PageBannerProps } from "./types";

/** Open a workspace page with an eyebrow, title, description and actions in an accented card. */
export function PageBanner({ actions, children, description, eyebrow, title }: PageBannerProps) {
  const heading = { heading: { description, eyebrow, level: 1, title }, role: "app-page" } as const;

  return (
    <Card
      className="mb-[var(--studio-heading-gap,clamp(1.25rem,4vw,2rem))] overflow-hidden border-border bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_11%,transparent),transparent_62%),var(--card)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-[linear-gradient(120deg,var(--primary),var(--secondary),var(--accent))]"
      layout="custom"
    >
      <PageHeading {...heading} actions={actions} className="p-[clamp(1.125rem,4vw,2.25rem)]" />
      {children}
    </Card>
  );
}
