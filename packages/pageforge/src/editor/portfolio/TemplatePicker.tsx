"use client";

import { cn } from "cn";

import { applyPortfolioTemplate, portfolioTemplates } from "@internal/config";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Typography } from "@mydevstudio/ui/typography";

import { LayoutEditor } from "./layout-editor";
import type { TemplatePickerProps } from "./types";

const schematicLayout: Record<string, string> = {
  blogger: "grid-cols-1",
  consultant: "grid-cols-[1fr_2fr] [&_i]:col-start-1 [&_i]:row-span-3",
  freelancer: "grid-cols-[1fr_2fr] [&_i]:col-start-1 [&_i]:row-span-3",
  photographer: "grid-cols-3",
  retail: "grid-cols-3",
  student: "grid-cols-1",
};

export function TemplatePicker({ profile, onChange }: TemplatePickerProps) {
  return (
    <section aria-label="Curated profession templates" className="grid min-w-0 gap-s">
      <Typography as="h2" variant="h6">
        Start with a composition
      </Typography>
      <Typography as="p" className="text-muted-foreground" variant="inherit">
        Change the arrangement, not your story. Content, hidden sections, private projects and PDF
        preferences are retained. Preview links open fictional examples.
      </Typography>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-md">
        {portfolioTemplates.map((template) => (
          <Card className="grid min-w-0 content-start gap-sm p-md" key={template.id} layout="plain">
            <div
              aria-hidden="true"
              className={cn(
                "grid h-24 gap-xs rounded-lg bg-secondary p-sm [&_i]:rounded-sm [&_i]:bg-primary/30 [&_span]:rounded-sm [&_span]:bg-border",
                schematicLayout[template.id] ?? "grid-cols-2 [&_i]:col-span-full",
              )}
            >
              <i />
              <span />
              <span />
              <span />
            </div>
            <Typography as="h3" className="font-semibold" variant="inherit">
              {template.name}
            </Typography>
            <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
              {template.description}
            </Typography>
            <div className="flex flex-wrap gap-xs">
              <Button
                onClick={() => onChange(applyPortfolioTemplate(profile, template.id))}
                type="button"
                variant="outline"
              >
                Use {template.id} template
              </Button>
              <Button
                href={`/portfolios/examples/${template.example}`}
                rel="noopener noreferrer"
                target="_blank"
                variant="ghost"
              >
                Preview ↗
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function PortfolioLayoutEditor(props: TemplatePickerProps) {
  return <LayoutEditor {...props} templates={<TemplatePicker {...props} />} />;
}
