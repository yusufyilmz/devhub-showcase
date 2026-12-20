import { useId } from "react";

import { getPortfolioCopy, type PortfolioProfile } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Label } from "@mydevstudio/ui/label";
import { SortableList } from "@mydevstudio/ui/sortable-list";
import { TextField } from "@mydevstudio/ui/text-field";
import { Textarea } from "@mydevstudio/ui/textarea";
import { Typography } from "@mydevstudio/ui/typography";

type PortfolioFooter = NonNullable<PortfolioProfile["footer"]>;
type FooterLink = NonNullable<PortfolioFooter["links"]>[number];

export function PortfolioFooterEditor({
  footer,
  language,
  onChange,
}: {
  footer: PortfolioFooter;
  language: PortfolioProfile["portfolioLanguage"];
  onChange: (footer: PortfolioFooter) => void;
}) {
  const descriptionId = useId();
  const links = footer.links ?? [];
  const byId = new Map(links.map((link) => [link.id, link]));
  const updateLinks = (next: FooterLink[]) => onChange({ ...footer, links: next });

  function updateLink(id: string, change: Partial<Pick<FooterLink, "href" | "label">>) {
    updateLinks(links.map((link) => (link.id === id ? { ...link, ...change } : link)));
  }

  return (
    <Card asChild layout="plain">
      <section className="grid min-w-0 gap-md p-md sm:p-lg">
        <div className="grid gap-xs">
          <Typography as="h2" variant="h6">
            Portfolio footer
          </Typography>
          <Typography as="p" className="text-muted-foreground" variant="inherit">
            Edit the text and links at the bottom of your portfolio. Save to preview your changes,
            then publish them when you’re ready.
          </Typography>
        </div>
        <div className="grid min-w-0 gap-xs">
          <Label htmlFor={descriptionId}>Footer text</Label>
          <Textarea
            id={descriptionId}
            maxLength={300}
            onChange={(event) => onChange({ ...footer, description: event.currentTarget.value })}
            placeholder={getPortfolioCopy(language).footer}
            rows={3}
            value={footer.description ?? ""}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-xs">
          <Typography as="h3" className="font-semibold" variant="inherit">
            Links
          </Typography>
          <Button
            disabled={links.length >= 6}
            onClick={() =>
              updateLinks([...links, { href: "", id: crypto.randomUUID(), label: "" }])
            }
            type="button"
            variant="outline"
          >
            + Add link
          </Button>
        </div>
        {links.length === 0 ? (
          <Typography as="p" className="text-muted-foreground" variant="inherit">
            Nothing here yet. Add your first item above.
          </Typography>
        ) : (
          <SortableList
            items={links.map(({ id, label }) => ({ id, label: label || "New item" }))}
            label="Footer links"
            onChange={(ids) => updateLinks(ids.flatMap((id) => byId.get(id) ?? []))}
            renderContent={(id) => {
              const link = byId.get(id);
              if (!link) return null;
              return (
                <div className="grid min-w-0 gap-sm p-sm">
                  <TextField
                    label="Link label"
                    maxLength={80}
                    onChange={(event) => updateLink(id, { label: event.currentTarget.value })}
                    required
                    value={link.label}
                  />
                  <TextField
                    label="Link URL"
                    onChange={(event) => updateLink(id, { href: event.currentTarget.value })}
                    pattern="https?://.+"
                    placeholder="https://example.com"
                    required
                    type="url"
                    value={link.href}
                  />
                  <Button
                    className="justify-self-start"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Remove ${link.label || "this item"}? Changes take effect when you save.`,
                        )
                      ) {
                        updateLinks(links.filter((item) => item.id !== id));
                      }
                    }}
                    size="sm"
                    type="button"
                    variant="destructive"
                  >
                    Remove
                  </Button>
                </div>
              );
            }}
          />
        )}
      </section>
    </Card>
  );
}
