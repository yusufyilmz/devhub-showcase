"use client";

import { Card } from "../../cards/card";
import { Checkbox } from "../../forms/checkbox";
import { Label } from "../../forms/label";
import { SelectField, SelectItem } from "../../forms/select";
import { Typography } from "../../typography/typography";
import type { CvSettingsEditorProps } from "./types";

const visibilityOptions = [
  ["showEmail", "Include email"],
  ["showPhone", "Include phone"],
  ["includeProjects", "Include public projects"],
  ["includeLanguages", "Include languages"],
] as const;

const pdfSelectClass = "h-11 rounded-2xl shadow-sm hover:border-primary/60";

export function CvSettingsEditor({
  settings,
  layout,
  layouts,
  onLayoutChange,
  onChange: update,
}: CvSettingsEditorProps) {
  return (
    <Card asChild layout="plain">
      <section className="grid min-w-0 gap-md p-md sm:grid-cols-2 sm:p-lg">
        <Typography as="h2" className="sm:col-span-2" variant="h6">
          Your PDF preferences
        </Typography>
        <SelectField
          className={pdfSelectClass}
          label="CV layout"
          onValueChange={onLayoutChange}
          value={layout}
        >
          {layouts.map(({ id, name }) => (
            <SelectItem key={id} value={id}>
              {name}
            </SelectItem>
          ))}
        </SelectField>
        <SelectField
          className={pdfSelectClass}
          label="Page size"
          onValueChange={(value) => {
            if (value === "A4" || value === "LETTER") update({ pageSize: value });
          }}
          value={settings.pageSize}
        >
          <SelectItem value="A4">A4</SelectItem>
          <SelectItem value="LETTER">US Letter</SelectItem>
        </SelectField>
        <SelectField
          className={pdfSelectClass}
          label="Body text size"
          onValueChange={(value) => {
            const fontSize = Number(value);
            if (fontSize === 9 || fontSize === 10 || fontSize === 11) update({ fontSize });
          }}
          value={String(settings.fontSize)}
        >
          <SelectItem value="9">Compact (9 pt)</SelectItem>
          <SelectItem value="10">Standard (10 pt)</SelectItem>
          <SelectItem value="11">Large (11 pt)</SelectItem>
        </SelectField>
        <div className="grid min-w-0 gap-xs sm:col-span-2 sm:grid-cols-2">
          {visibilityOptions.map(([key, label]) => (
            <Label
              className="flex min-w-0 items-center gap-s rounded-lg border border-border p-sm"
              key={key}
            >
              <Checkbox
                checked={settings[key]}
                onCheckedChange={(checked) => update({ [key]: checked === true })}
              />
              {label}
            </Label>
          ))}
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
