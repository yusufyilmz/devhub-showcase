"use client";

import { getPortfolioCopy, type PortfolioProfile } from "@shared/config";
import { Card } from "@shared/ui/cards";
import { TextArea, TextField } from "@shared/ui/forms";
import { CollectionEditor } from "@shared/ui/section-editors";

import { PortfolioTypePicker } from "../../../portfolio/components/portfolio-type-picker";
import { TemplatePicker } from "../../../portfolio/components/template-picker";

export function LayoutEditor({
  profile,
  onChange,
}: {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
}) {
  const footer = profile.footer ?? {};
  const update = (change: typeof footer) =>
    onChange({ ...profile, footer: { ...footer, ...change } });
  return (
    <>
      <Card asChild layout="plain" surface="portfolio">
        <section className="editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px]">
          <PortfolioTypePicker
            onChange={(portfolioType) => onChange({ ...profile, portfolioType })}
            value={profile.portfolioType ?? "engineer"}
          />
          <TemplatePicker onChange={onChange} profile={profile} />
          <p>Your CV layout is chosen separately in the PDF section.</p>
        </section>
      </Card>
      <Card asChild layout="plain" surface="portfolio">
        <section className="editor-card grid gap-md rounded-xl border border-border bg-card p-md sm:p-lg">
          <div className="grid gap-xs">
            <h2 className="text-lg font-semibold">Portfolio footer</h2>
            <p className="text-sm text-muted-foreground">
              Edit the text and links at the bottom of your portfolio. Save to preview your changes,
              then publish them when you’re ready.
            </p>
          </div>
          <TextArea
            label="Footer text"
            maxLength={300}
            onChange={(event) => update({ description: event.target.value })}
            placeholder={getPortfolioCopy(profile.portfolioLanguage).footer}
            rows={3}
            value={footer.description ?? ""}
          />
          <CollectionEditor
            create={() => ({ href: "", id: crypto.randomUUID(), label: "" })}
            getTitle={(link) => link.label}
            items={footer.links ?? []}
            maxItems={6}
            onChange={(links) => update({ links })}
            render={(link, change) => (
              <>
                <TextField
                  fullWidth
                  label="Link label"
                  maxLength={80}
                  onChange={(event) => change({ ...link, label: event.target.value })}
                  required
                  value={link.label}
                />
                <TextField
                  fullWidth
                  label="Link URL"
                  onChange={(event) => change({ ...link, href: event.target.value })}
                  pattern="https?://.+"
                  placeholder="https://example.com"
                  required
                  type="url"
                  value={link.href}
                />
              </>
            )}
            title="Link"
          />
        </section>
      </Card>
    </>
  );
}
