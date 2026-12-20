"use client";

import { type ReactNode, useId } from "react";

import { ChevronDown } from "lucide-react";

import { cvLayouts } from "@internal/types";
import { Card } from "@mydevstudio/ui/card";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Label } from "@mydevstudio/ui/label";
import { Typography } from "@mydevstudio/ui/typography";

import type { PortfolioEditorProps } from "../types";

const defaults = {
  fontSize: 9,
  includeLanguages: true,
  includeProjects: true,
  pageSize: "A4",
  showEmail: true,
  showPhone: true,
} satisfies NonNullable<PortfolioEditorProps["profile"]["cvSettings"]>;

const visibilityOptions = [
  ["showEmail", "Include email"],
  ["showPhone", "Include phone"],
  ["includeProjects", "Include public projects"],
  ["includeLanguages", "Include languages"],
] as const;

function PdfSelect({
  children,
  label,
  onChange,
  value,
}: {
  children: ReactNode;
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-xs">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative min-w-0">
        <select
          className="block h-11 w-full min-w-0 appearance-none rounded-2xl border border-border bg-card ps-sm pe-(--spacing-xl) text-sm leading-5 text-foreground shadow-sm outline-none hover:border-primary/60 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
          id={id}
          onChange={(event) => onChange(event.currentTarget.value)}
          value={value}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-(--spacing-sm) top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </div>
  );
}

export function CvSettingsEditor({ profile, onChange }: PortfolioEditorProps) {
  const settings = profile.cvSettings ?? defaults;
  const update = (change: Partial<NonNullable<PortfolioEditorProps["profile"]["cvSettings"]>>) =>
    onChange({
      ...profile,
      cvFields: {
        ...profile.cvFields,
        ...(change.showEmail === undefined ? {} : { email: change.showEmail }),
        ...(change.showPhone === undefined ? {} : { phone: change.showPhone }),
      },
      cvSettings: { ...settings, ...change },
    });

  return (
    <Card asChild layout="plain">
      <section className="grid min-w-0 gap-md p-md sm:grid-cols-2 sm:p-lg">
        <Typography as="h2" className="sm:col-span-2" variant="h6">
          Your PDF preferences
        </Typography>
        <PdfSelect
          label="CV layout"
          onChange={(value) => {
            const layout = cvLayouts.find(({ id }) => id === value);
            if (layout) onChange({ ...profile, cvLayout: layout.id });
          }}
          value={profile.cvLayout ?? "classic"}
        >
          {cvLayouts.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </PdfSelect>
        <PdfSelect
          label="Page size"
          onChange={(value) => {
            if (value === "A4" || value === "LETTER") update({ pageSize: value });
          }}
          value={settings.pageSize}
        >
          <option value="A4">A4</option>
          <option value="LETTER">US Letter</option>
        </PdfSelect>
        <PdfSelect
          label="Body text size"
          onChange={(value) => {
            const fontSize = Number(value);
            if (fontSize === 9 || fontSize === 10 || fontSize === 11) update({ fontSize });
          }}
          value={String(settings.fontSize)}
        >
          <option value="9">Compact (9 pt)</option>
          <option value="10">Standard (10 pt)</option>
          <option value="11">Large (11 pt)</option>
        </PdfSelect>
        <div className="grid min-w-0 gap-xs sm:col-span-2 sm:grid-cols-2">
          {visibilityOptions.map(([key, label]) => {
            const field = key === "showEmail" ? "email" : key === "showPhone" ? "phone" : undefined;
            return (
              <Label
                className="flex min-w-0 items-center gap-s rounded-lg border border-border p-sm"
                key={key}
              >
                <Checkbox
                  checked={settings[key] && (!field || profile.cvFields?.[field] !== false)}
                  onCheckedChange={(checked) => update({ [key]: checked === true })}
                />
                {label}
              </Label>
            );
          })}
        </div>
        <Typography as="p" className="text-muted-foreground sm:col-span-2" variant="inherit">
          ATS-friendly layouts use a single text column and visible URLs. Compatibility varies by
          applicant tracking system; no layout guarantees acceptance. Your Appearance accent applies
          to the other PDF layouts. These settings are saved only to your CV.
        </Typography>
      </section>
    </Card>
  );
}
