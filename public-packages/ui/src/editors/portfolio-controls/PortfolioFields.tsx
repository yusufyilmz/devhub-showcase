"use client";

import { useId } from "react";

import { Label } from "../../forms/label";
import { TextField } from "../../forms/text-field";
import { Textarea } from "../../forms/textarea";
import type { EditorFieldProps } from "./types";

export function EditorField({ hint, label, multiline, onChange, ...input }: EditorFieldProps) {
  const id = useId();
  if (!multiline) {
    return (
      <TextField
        {...input}
        containerClassName="editor-field"
        helperText={hint}
        label={label}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
    );
  }
  return (
    <div className="editor-field col-span-full grid min-w-0 gap-xs">
      <Label htmlFor={id} required={input.required}>
        {label}
      </Label>
      <Textarea
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="min-h-24 resize-y"
        id={id}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder={input.placeholder}
        required={input.required}
        rows={4}
        value={input.value}
      />
      {hint && (
        <p className="text-xs text-muted-foreground" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function LinesField({
  label,
  hint = "One item per line.",
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string[];
  onChange: (lines: string[]) => void;
}) {
  return (
    <EditorField
      hint={hint}
      label={label}
      multiline
      onChange={(text) => onChange(text.split("\n"))}
      value={value.join("\n")}
    />
  );
}
