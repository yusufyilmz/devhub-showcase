"use client";

import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Input } from "../../forms/input";
import { Switch } from "../../forms/switch";
import { CustomizerField } from "../customizer-field";

type FieldBase = { id: string; label: string; disabled?: boolean };
export type ComponentCustomizerField =
  | (FieldBase & { type: "text"; value: string })
  | (FieldBase & { type: "toggle"; value: boolean })
  | (FieldBase & {
      type: "select";
      value: string;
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
        <h2 className="text-lg font-semibold wrap-anywhere">{title}</h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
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
        <select
          className="min-w-0 rounded-md border border-border bg-background px-sm py-s text-sm focus-visible:outline-2 focus-visible:outline-ring"
          disabled={disabled}
          id={id}
          onChange={(event) => change(event.target.value)}
          value={field.value}
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
