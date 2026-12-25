"use client";

import { OTPInput, type OTPInputProps, type SlotProps } from "input-otp";

import { cn } from "../../styles/cn";

export type InputOTPProps = Omit<OTPInputProps, "maxLength" | "render" | "children"> & {
  /** Number of digit slots. The design uses six. */
  length?: number;
  /** Marks the code as invalid. Also sets `aria-invalid` on the real input. */
  invalid?: boolean;
  /** Gives each slot its own border colour, from the theme's palette. Invalid still turns every slot red. */
  colorful?: boolean;
};

const slotColors = [
  { active: "outline-primary", border: "border-primary" },
  { active: "outline-chart-1", border: "border-chart-1" },
  { active: "outline-chart-2", border: "border-chart-2" },
  { active: "outline-chart-3", border: "border-chart-3" },
  { active: "outline-chart-4", border: "border-chart-4" },
  { active: "outline-chart-5", border: "border-chart-5" },
] as const;

function slotClassName(slot: SlotProps, invalid: boolean, color?: (typeof slotColors)[number]) {
  const tone = invalid
    ? { active: "border-destructive outline-destructive", border: "border-destructive" }
    : color
      ? { active: `${color.border} ${color.active}`, border: color.border }
      : { active: "border-primary outline-primary", border: "border-muted-foreground" };

  return cn(
    "relative flex h-9 w-8 items-center justify-center rounded-sm border bg-background text-sm shadow-xs leading-4.5 text-foreground transition-colors motion-duration-fast",
    tone.border,
    slot.isActive && "z-10 outline-2 -outline-offset-2 outline-solid",
    slot.isActive && tone.active,
  );
}

/** Collect a one-time code in separate digit cells. */
export function InputOTP({
  "aria-invalid": ariaInvalid,
  className,
  colorful = false,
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
        <div className="flex items-center gap-xs">
          {slots.map((slot, index) => (
            <div
              aria-hidden="true"
              className={slotClassName(
                slot,
                isInvalid,
                colorful ? slotColors[index % slotColors.length] : undefined,
              )}
              data-active={slot.isActive}
              data-colorful={colorful || undefined}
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
