import type { ReactNode } from "react";

import { cn } from "cn";

import { Label } from "../../forms/label";

export type CustomizerFieldProps = {
  label: string;
  controlId?: string;
  preference?: "selected" | "inherited";
  children: ReactNode;
  className?: string;
};

export function CustomizerField({
  label,
  controlId,
  preference = "selected",
  children,
  className,
}: CustomizerFieldProps) {
  return (
    <div
      className={cn("grid min-w-0 gap-xs", className)}
      data-preference={preference}
      data-slot="customizer-field"
    >
      {controlId ? (
        <Label className="text-sm font-semibold" htmlFor={controlId} unstyled>
          {label}
        </Label>
      ) : (
        <span className="text-sm font-semibold">{label}</span>
      )}
      {children}
    </div>
  );
}
