import { Button } from "../../actions/button";
import { Flex } from "../../layout/flex";
import type { PortfolioSourcesProps } from "./types";
export function PortfolioSources({ sources, compact }: PortfolioSourcesProps) {
  const links = sources.filter(({ href }) => /^\/[a-zA-Z0-9_-]+#[a-zA-Z0-9%_-]+$/.test(href));

  if (compact && !links.length) return null;
  return (
    <Flex
      aria-label="Published portfolio sources"
      as="nav"
      className={compact ? "published-sources mb-sm shrink-0 overflow-x-auto text-xs" : "mb-sm"}
      gap={compact ? "xs" : "md"}
    >
      {links.map(({ href, label }) => (
        <Button href={href} key={href} variant="outline">
          {label}
        </Button>
      ))}
    </Flex>
  );
}
