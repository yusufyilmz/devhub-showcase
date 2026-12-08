"use client";

import { useEffect, useId, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Input } from "../input/input";
import { Label } from "../label/label";
import type { FileUploadProps } from "./types";

export function FileUpload({
  accept,
  browseLabel = "Choose file",
  className,
  disabled,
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
  const inputRef = useRef<HTMLInputElement>(null);
  const [pickedFilename, setPickedFilename] = useState<string>();
  const visibleFilename = pickedFilename ?? filename ?? emptyLabel;

  useEffect(() => {
    const input = inputRef.current;
    const form = input?.form;
    const onReset = (event: Event) => {
      queueMicrotask(() => {
        if (!event.defaultPrevented && input) {
          input.value = "";
          setPickedFilename(undefined);
        }
      });
    };
    form?.addEventListener("reset", onReset);
    return () => form?.removeEventListener("reset", onReset);
  }, []);

  return (
    <div className={cn("grid w-full min-w-0 gap-1", className)} data-slot="file-upload">
      <Label className="font-semibold leading-tight" htmlFor={inputId} id={labelId}>
        {label}
      </Label>
      <div
        className={cn(
          "flex min-w-0 items-center gap-3 rounded-md border border-border bg-background p-1 text-sm",
          error && "border-destructive",
        )}
      >
        <Input
          accept={accept}
          aria-describedby={messageId}
          aria-invalid={Boolean(error) || undefined}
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
        />
        <Button
          aria-describedby={messageId ? `${filenameId} ${messageId}` : filenameId}
          aria-labelledby={`${buttonId} ${labelId}`}
          className="shrink-0 border-muted-foreground disabled:border-transparent"
          disabled={disabled}
          id={buttonId}
          onClick={() => inputRef.current?.click()}
          size="sm"
          type="button"
          variant="outline"
        >
          {browseLabel}
        </Button>
        <span
          aria-live="polite"
          className="min-w-0 truncate text-muted-foreground"
          id={filenameId}
          title={visibleFilename}
        >
          {visibleFilename}
        </span>
      </div>
      {message && (
        <p
          className={cn(
            "text-xs leading-normal text-muted-foreground",
            error && "text-[color:var(--clr-red-400)] dark:text-[color:var(--clr-red-700)]",
          )}
          id={messageId}
          role={error ? "alert" : undefined}
        >
          {message}
        </p>
      )}
    </div>
  );
}
