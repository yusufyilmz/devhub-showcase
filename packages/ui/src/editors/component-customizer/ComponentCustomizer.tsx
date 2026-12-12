"use client";

import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Input } from "../../forms/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../forms/select";
import { Switch } from "../../forms/switch";
import { Typography } from "../../typography/typography";
import { CustomizerField } from "../customizer-field";

type FieldBase = { id: string; label: string; disabled?: boolean };
export type ComponentCustomizerField =
  | (FieldBase & { type: "text"; value: string })
  | (FieldBase & { type: "toggle"; value: boolean })
  | (FieldBase & {
      type: "select";
      value: string;
      /** Option values must not be empty strings. */
      options: readonly { label: string; value: string }[];
    });

export type ComponentCustomizerProps = {
  title: string;
  description?: string;
  preview?: ReactNode;
  code?: ReactNode;
  fields?: readonly ComponentCustomizerField[];
  onFieldChange?: (id: string, value: string | boolean) => void;
  theme?: ReactNode;
  viewport?: "wide" | "compact";
};

export function ComponentCustomizer({
  title,
  description,
  preview,
  fields,
  onFieldChange,
  theme,
  code,
  viewport = "wide",
}: ComponentCustomizerProps) {
  return (
    <section
      className="@container grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground"
      data-slot="component-customizer"
      data-viewport={viewport}
    >
      <header className="grid gap-xs">
        <Typography as="h2" className="text-lg font-semibold wrap-anywhere" variant="inherit">
          {title}
        </Typography>
        {description && (
          <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
            {description}
          </Typography>
        )}
      </header>
      <div
        className={cn(
          "grid min-w-0 gap-md",
          viewport === "wide" && (fields?.length || theme) && preview && "@min-[44rem]:grid-cols-2",
        )}
      >
        <div className="grid min-w-0 content-start gap-sm">
          {theme}
          {fields?.map((field) => (
            <FieldControl field={field} key={field.id} onFieldChange={onFieldChange} />
          ))}
        </div>
        {preview}
      </div>
      {code}
    </section>
  );
}

function FieldControl({
  field,
  onFieldChange,
}: {
  field: ComponentCustomizerField;
  onFieldChange: ComponentCustomizerProps["onFieldChange"];
}) {
  const id = useId();
  const disabled = field.disabled || !onFieldChange;
  const change = (value: string | boolean) => onFieldChange?.(field.id, value);
  let input: ReactNode;
  switch (field.type) {
    case "toggle":
      input = <Switch checked={field.value} disabled={disabled} id={id} onCheckedChange={change} />;
      break;
    case "select":
      input = (
        <Select disabled={disabled} onValueChange={change} value={field.value}>
          <SelectTrigger className="w-full" id={id}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent aria-label={field.label}>
            {field.options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
      break;
    default:
      input = (
        <Input
          disabled={disabled}
          id={id}
          onChange={(event) => change(event.target.value)}
          value={field.value}
        />
      );
  }
  return (
    <CustomizerField controlId={id} label={field.label}>
      {input}
    </CustomizerField>
  );
}
