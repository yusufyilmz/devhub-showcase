import { Button } from "@mydevstudio/ui/button";
import { Flex } from "@mydevstudio/ui/flex";
export function PortfolioSources({ sources }: { sources: { label: string; href: string }[] }) {
  const links = sources.filter(({ href }) => /^\/[a-zA-Z0-9_-]+#[a-zA-Z0-9%_-]+$/.test(href));

  return (
    <Flex aria-label="Published portfolio sources" as="nav" className="mb-sm">
      {links.map(({ href, label }) => (
        <Button href={href} key={href} variant="outline">
          {label}
        </Button>
      ))}
    </Flex>
  );
}
