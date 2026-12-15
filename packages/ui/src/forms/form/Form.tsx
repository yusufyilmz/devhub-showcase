"use client";

import type * as React from "react";
import { createContext, useContext, useId } from "react";
import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
  FormProvider,
  useFormContext,
  useFormState,
} from "react-hook-form";

import { Slot } from "radix-ui";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";
import { Label } from "../label";

/** Wraps `useForm()` results so the fields below can read their state. */
export const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = createContext<FormFieldContextValue>({} as FormFieldContextValue);

export function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({ ...props }: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

type FormItemContextValue = {
  id: string;
};

const FormItemContext = createContext<FormItemContextValue>({} as FormItemContextValue);

export function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  const id = useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div className={cn("grid gap-xs", className)} data-slot="form-item" {...props} />
    </FormItemContext.Provider>
  );
}

export function useFormField() {
  const fieldContext = useContext(FormFieldContext);
  const itemContext = useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext.name || !itemContext.id) {
    throw new Error("useFormField must be used inside <FormField> and <FormItem>.");
  }

  const { id } = itemContext;

  return {
    formDescriptionId: `${id}-form-item-description`,
    formItemId: `${id}-form-item`,
    formMessageId: `${id}-form-item-message`,
    id,
    name: fieldContext.name,
    ...fieldState,
  };
}

export function FormLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  const { error, formItemId } = useFormField();

  return (
    <Label
      className={cn("data-[error=true]:text-destructive-text", className)}
      data-error={!!error}
      data-slot="form-label"
      htmlFor={formItemId}
      {...props}
    />
  );
}

export function FormControl(props: React.ComponentProps<typeof Slot.Root>) {
  const { error, formDescriptionId, formItemId, formMessageId } = useFormField();
  const describedBy = error ? `${formDescriptionId} ${formMessageId}` : formDescriptionId;

  return (
    <Slot.Root
      aria-describedby={describedBy}
      aria-invalid={!!error}
      data-slot="form-control"
      id={formItemId}
      {...props}
    />
  );
}

export function FormDescription({ className, ...props }: Omit<React.ComponentProps<"p">, "color">) {
  const { formDescriptionId } = useFormField();

  return (
    <Typography
      as="p"
      className={cn("text-xs leading-4.5 text-muted-foreground", className)}
      data-slot="form-description"
      id={formDescriptionId}
      variant="inherit"
      {...props}
    />
  );
}

export function FormMessage({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"p">, "color">) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error.message ?? "") : children;

  if (!body) {
    return null;
  }

  return (
    <Typography
      as="p"
      className={cn("text-xs leading-4.5 text-destructive-text", className)}
      data-slot="form-message"
      id={formMessageId}
      role={error ? "alert" : undefined}
      variant="inherit"
      {...props}
    >
      {body}
    </Typography>
  );
}
