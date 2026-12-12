import type { ReactNode } from "react";

import { cn } from "cn";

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
        <label className="text-sm font-semibold" htmlFor={controlId}>
          {label}
        </label>
      ) : (
        <span className="text-sm font-semibold">{label}</span>
      )}
      {children}
    </div>
  );
}
