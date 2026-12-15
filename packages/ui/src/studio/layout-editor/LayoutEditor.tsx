"use client";

import { useId } from "react";

import { portfolioTypes } from "@shared/types";

import { Card } from "../../cards/card";
import { ChoiceTiles } from "../../editors/ChoiceTiles";
import { Typography } from "../../typography/typography";
import type { PortfolioEditorProps } from "../types";
import { PortfolioFooterEditor } from "./PortfolioFooterEditor";
import { PortfolioTemplates } from "./PortfolioTemplates";

const layoutOptions = portfolioTypes.map((type) => ({
  description: `${type.description} ${type.audience}`,
  id: type.id,
  label: type.name,
  preview: (
    <span
      className="group/preview relative block h-32 overflow-hidden rounded-md border border-border bg-background p-sm data-[type=consultant]:ps-[45%] data-[type=consultant]:before:absolute data-[type=consultant]:before:inset-y-sm data-[type=consultant]:before:start-sm data-[type=consultant]:before:w-1/4 data-[type=consultant]:before:rounded-sm data-[type=consultant]:before:bg-primary/15 data-[type=consultant]:before:content-[''] data-[type=minimal]:px-[25%]"
      data-type={type.id}
    >
      <span className="mb-xs block h-2.5 w-2/3 rounded-sm bg-foreground/50 group-data-[type=designer]/preview:h-5 group-data-[type=designer]/preview:w-[90%]" />
      <span className="mb-sm block h-1 w-2/5 rounded-sm bg-foreground/25" />
      <span className="grid grid-cols-2 gap-xs group-data-[type=consultant]/preview:grid-cols-1 group-data-[type=consultant]/preview:[&>span]:h-3 group-data-[type=creator]/preview:[&>span:first-child]:col-span-full group-data-[type=designer]/preview:grid-cols-3 group-data-[type=engineer]/preview:[&>span:first-child]:row-span-2 group-data-[type=minimal]/preview:grid-cols-1 group-data-[type=minimal]/preview:[&>span]:h-1 group-data-[type=trainer]/preview:grid-cols-1 group-data-[type=trainer]/preview:[&>span]:h-4">
        <span className="min-h-3 rounded-sm bg-primary/15" />
        <span className="h-7 rounded-sm bg-primary/15" />
        <span className="h-7 rounded-sm bg-primary/15" />
      </span>
    </span>
  ),
}));

export function LayoutEditor({ profile, onChange }: PortfolioEditorProps) {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <div className="grid min-w-0 gap-md">
      <Card asChild layout="plain">
        <section className="grid min-w-0 gap-lg p-md sm:p-lg">
          <div className="grid min-w-0 gap-s">
            <Typography as="h2" id={titleId} variant="h6">
              Choose your portfolio layout
            </Typography>
            <Typography
              as="p"
              className="text-muted-foreground"
              id={descriptionId}
              variant="inherit"
            >
              The same information, presented your way. You can change this later without losing
              your content.
            </Typography>
            <ChoiceTiles
              className="sm:grid-cols-2"
              describedBy={descriptionId}
              labelledBy={titleId}
              onValueChange={(id) => {
                const portfolioType = portfolioTypes.find((type) => type.id === id)?.id;
                if (portfolioType) onChange({ ...profile, portfolioType });
              }}
              options={layoutOptions}
              value={profile.portfolioType ?? "engineer"}
            />
          </div>
          <PortfolioTemplates onChange={onChange} profile={profile} />
          <Typography as="p" className="text-muted-foreground" variant="inherit">
            Your CV layout is chosen separately in the PDF section.
          </Typography>
        </section>
      </Card>
      <PortfolioFooterEditor
        footer={profile.footer ?? {}}
        language={profile.portfolioLanguage}
        onChange={(footer) => onChange({ ...profile, footer })}
      />
    </div>
  );
}
