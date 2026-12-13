import { StudioButton } from "../actions/studio-button";

export type PublishedSourcesProps = { sources: { label: string; href: string }[] };

export function PublishedSources({ sources }: PublishedSourcesProps) {
  const allowed = sources.filter((source) =>
    /^\/[a-zA-Z0-9_-]+#[a-zA-Z0-9%_-]+$/.test(source.href),
  );
  if (!allowed.length) return null;
  return (
    <nav
      aria-label="Published portfolio sources"
      className="published-sources [display:flex] [flex-shrink:0] [gap:6px] [margin-bottom:12px] [overflow-x:auto] [&_.ui-button]:[flex-shrink:0] [font-size:12px]"
    >
      {allowed.map((source) => (
        <StudioButton href={source.href} key={source.href} variant="outline">
          {source.label}
        </StudioButton>
      ))}
    </nav>
  );
}
