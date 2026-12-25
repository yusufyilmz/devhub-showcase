"use client";

import type * as React from "react";
import type { ComponentProps } from "react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { Label } from "../label";

export type FileUploadProps = Pick<
  ComponentProps<"input">,
  "accept" | "disabled" | "id" | "name" | "onChange"
> & {
  /** Text on the browse button. */
  browseLabel?: string;
  className?: string;
  /** Text shown while no file is chosen. */
  emptyLabel?: string;
  /** Error copy. Shown in place of the helper text and announced when it appears. */
  error?: string;
  /** Display name of an existing attachment, shown until a new file is selected. */
  filename?: string;
  /** Format and size guidance shown below the field. */
  helperText?: string;
  label: string;
};

/** Empties the file input when its form resets, unless the reset was prevented. */
function useClearOnFormReset(
  inputRef: React.RefObject<HTMLInputElement | null>,
  onCleared: () => void,
) {
  useEffect(() => {
    const input = inputRef.current;
    const form = input?.form;
    const onReset = (event: Event) => {
      queueMicrotask(() => {
        if (!event.defaultPrevented && input) {
          input.value = "";
          onCleared();
        }
      });
    };
    form?.addEventListener("reset", onReset);
    return () => form?.removeEventListener("reset", onReset);
  }, [inputRef, onCleared]);
}

/** Let people choose one file with a visible name, helper text and error. */
export function FileUpload({
  accept,
  browseLabel = "Choose file",
  className,
  disabled = false,
  emptyLabel = "No file selected",
  error,
  filename,
  helperText,
  id,
  label,
  name,
  onChange,
}: FileUploadProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const labelId = `${inputId}-label`;
  const buttonId = `${inputId}-browse`;
  const filenameId = `${inputId}-filename`;
  const message = error || helperText;
  const messageId = message ? `${inputId}-message` : undefined;
  const isInvalid = Boolean(error);
  const inputRef = useRef<HTMLInputElement>(null);
  const [pickedFilename, setPickedFilename] = useState<string>();
  const visibleFilename = pickedFilename ?? filename ?? emptyLabel;

  useClearOnFormReset(inputRef, () => setPickedFilename(undefined));

  return (
    <div className={cn("grid w-full min-w-0 gap-xs", className)} data-slot="file-upload">
      <Label className="leading-tight font-semibold" htmlFor={inputId} id={labelId}>
        {label}
      </Label>
      <div
        className={cn(
          "flex min-w-0 items-center gap-sm rounded-md border border-border bg-background p-xs text-sm text-foreground",
          isInvalid && "border-destructive",
          disabled && "opacity-50",
        )}
      >
        <Input
          accept={accept}
          aria-describedby={messageId}
          aria-invalid={isInvalid || undefined}
          disabled={disabled}
          hidden
          id={inputId}
          name={name}
          onChange={(event) => {
            setPickedFilename(event.currentTarget.files?.[0]?.name);
            onChange?.(event);
          }}
          ref={inputRef}
          type="file"
          unstyled
        />
        <Button
          aria-describedby={messageId ? `${filenameId} ${messageId}` : filenameId}
          aria-labelledby={`${buttonId} ${labelId}`}
          className="h-8 shrink-0 rounded-lg border-input bg-background px-sm text-foreground hover:bg-muted"
          disabled={disabled}
          id={buttonId}
          onClick={() => inputRef.current?.click()}
          type="button"
          variant="outline"
        >
          {browseLabel}
        </Button>
        <span
          aria-live="polite"
          className={cn(
            "min-w-0 truncate",
            "text-muted-foreground data-[filled=true]:text-foreground",
          )}
          data-filled={Boolean(pickedFilename ?? filename)}
          id={filenameId}
          title={visibleFilename}
        >
          {visibleFilename}
        </span>
      </div>
      {message ? (
        <Typography
          as="p"
          className={cn(
            "text-xs leading-4.5 text-muted-foreground",
            isInvalid && "text-destructive-text",
          )}
          id={messageId}
          role={isInvalid ? "alert" : undefined}
          variant="inherit"
        >
          {message}
        </Typography>
      ) : null}
    </div>
  );
}
