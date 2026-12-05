"use client";

import { useId } from "react";

import { cn } from "cn";

import { Field, FieldDescription, FieldLabel } from "../../components/field";
import { Input } from "../../components/input";
import { Textarea } from "../../components/textarea";
import type { FieldOptions } from "../types";

/** Labeled text input or textarea that reports the plain string value. */
export function EditorField({
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
  hint,
  placeholder,
  required = false,
}: FieldOptions) {
  const fieldId = useId();
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const controlProps = {
    "aria-describedby": hintId,
    id: fieldId,
    placeholder,
    required,
    value,
  };

  return (
    <Field className={cn("editor-field min-w-0 gap-xs", multiline && "full-width col-span-full")}>
      <FieldLabel className="wrap-anywhere" htmlFor={fieldId}>
        {label}
      </FieldLabel>
      {multiline ? (
        <Textarea
          {...controlProps}
          className="min-h-24 resize-y"
          onChange={(event) => onChange(event.target.value)}
          rows={4}
        />
      ) : (
        <Input {...controlProps} onChange={(event) => onChange(event.target.value)} type={type} />
      )}
      {hint && (
        <FieldDescription className="text-xs" id={hintId}>
          {hint}
        </FieldDescription>
      )}
    </Field>
  );
}
