"use client";

import { cn } from "cn";
import { OTPInput, type OTPInputProps, type SlotProps } from "input-otp";

export type InputOTPProps = Omit<OTPInputProps, "maxLength" | "render" | "children"> & {
  /** Number of digit slots. The design uses six. */
  length?: number;
  /** Marks the code as invalid. Also sets `aria-invalid` on the real input. */
  invalid?: boolean;
};

function slotClassName(slot: SlotProps, invalid: boolean) {
  return cn(
    "relative flex h-9 w-8 items-center justify-center rounded-sm border bg-background text-sm leading-[18px] text-foreground transition-colors motion-duration-fast",
    invalid ? "border-destructive" : "border-muted-foreground",
    slot.isActive && "z-10 outline-2 -outline-offset-2 outline-solid",
    slot.isActive &&
      (invalid ? "border-destructive outline-destructive" : "border-primary outline-primary"),
  );
}

export function InputOTP({
  "aria-invalid": ariaInvalid,
  className,
  containerClassName,
  invalid = false,
  length = 6,
  ...props
}: InputOTPProps) {
  const isInvalid = invalid || ariaInvalid === true || ariaInvalid === "true";

  return (
    <OTPInput
      aria-invalid={isInvalid || undefined}
      autoComplete="one-time-code"
      className={cn("disabled:cursor-not-allowed", className)}
      containerClassName={cn("flex items-center has-disabled:opacity-50", containerClassName)}
      data-slot="input-otp"
      maxLength={length}
      render={({ slots }) => (
        <div className="flex items-center gap-(--spacing-xs)">
          {slots.map((slot, index) => (
            <div
              aria-hidden="true"
              className={slotClassName(slot, isInvalid)}
              data-active={slot.isActive}
              data-slot="input-otp-slot"
              // Slots are positional and never reorder.
              key={`slot-${index.toString()}`}
            >
              {slot.char}
              {slot.hasFakeCaret ? (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="h-4 w-px bg-foreground" />
                </span>
              ) : null}
            </div>
          ))}
        </div>
      )}
      {...props}
    />
  );
}
