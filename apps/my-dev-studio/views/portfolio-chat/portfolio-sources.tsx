import { Button } from "@shared/ui/button";
import { PublishedSources } from "@shared/ui/published-sources";

export function PortfolioSources({ sources }: { sources: { label: string; href: string }[] }) {
  const links = sources.filter(({ href }) => /^\/[a-zA-Z0-9_-]+#[a-zA-Z0-9%_-]+$/.test(href));

  return (
    <PublishedSources className="mb-sm" label="Published portfolio sources">
      {links.map(({ href, label }) => (
        <Button href={href} key={href} presentation="expressive" variant="outline">
          {label}
        </Button>
      ))}
    </PublishedSources>
  );
}
