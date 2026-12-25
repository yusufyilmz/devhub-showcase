import { type ReactNode, useId } from "react";

import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { Input, type InputProps } from "../input";
import { Label } from "../label/Label";

export type TextFieldProps = InputProps & {
  /** Visible label. It is linked to the input with `htmlFor`. */
  label?: ReactNode;
  /** Supporting copy below the field. An `error` replaces it. */
  helperText?: ReactNode;
  /** Error copy. It is announced as soon as it appears and marks the field invalid. */
  error?: ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  helperClassName?: string;
};

/** Collect a labelled text value with helper or error copy. */
export function TextField({
  "aria-describedby": describedBy,
  label,
  helperText,
  error,
  required = false,
  id: idProp,
  containerClassName,
  labelClassName,
  helperClassName,
  className,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = idProp ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? helperText;
  const hasError = Boolean(error);

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-xs", containerClassName)}>
      {label ? (
        <Label className={labelClassName} htmlFor={inputId} required={required}>
          {label}
        </Label>
      ) : null}
      <Input
        {...props}
        aria-describedby={
          [describedBy, message && messageId].filter(Boolean).join(" ") || undefined
        }
        aria-invalid={hasError || props["aria-invalid"] || undefined}
        className={className}
        id={inputId}
        required={required}
      />
      {message ? (
        <Typography
          as="p"
          className={cn(
            "text-xs leading-4.5",
            hasError ? "text-destructive-text" : "text-muted-foreground",
            helperClassName,
          )}
          data-slot="text-field-message"
          id={messageId}
          role={hasError ? "alert" : undefined}
          variant="inherit"
        >
          {message}
        </Typography>
      ) : null}
    </div>
  );
}
