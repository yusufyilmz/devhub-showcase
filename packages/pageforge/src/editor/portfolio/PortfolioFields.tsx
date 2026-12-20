"use client";

import { type ComponentProps, type ReactNode, useId } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

import { Label } from "@mydevstudio/ui/label";
import { TextField } from "@mydevstudio/ui/text-field";
import { Textarea } from "@mydevstudio/ui/textarea";

type EditorFieldProps = {
  label: string;
  hint?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: ComponentProps<"input">["type"];
  required?: boolean;
  multiline?: boolean;
};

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

// Preserve native form submission, optgroups, and mobile pickers inside the portfolio form.
export function NativeSelect({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-10 w-full min-w-0 rounded-md border border-border bg-card px-sm text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-xs">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative min-w-0">
        <NativeSelect
          className="appearance-none pe-(--spacing-xl)"
          id={id}
          onChange={(event) => onChange(event.currentTarget.value)}
          value={value}
        >
          {children}
        </NativeSelect>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-(--spacing-sm) top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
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
