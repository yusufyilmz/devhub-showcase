import type { ComponentProps } from "react";

import { cn } from "cn";

import { Spinner } from "../../feedback/spinner";
import { type ButtonVariants, buttonVariants } from "./styles";

export type ButtonProps = ComponentProps<"button"> &
  ButtonVariants & {
    /** Shows a spinner, keeps the label's width and blocks clicks. */
    loading?: boolean;
    /** Text announced while loading. Defaults to "Loading". */
    loadingLabel?: string;
    /** Skips variant styles and decorative motion. */
    unstyled?: boolean;
  };

export function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  loading = false,
  loadingLabel,
  unstyled = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled) || loading;

  if (unstyled) {
    return (
      <button
        aria-busy={loading || undefined}
        className={className}
        disabled={isDisabled}
        type={type}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ className, size, variant }), !isDisabled && "motion-press")}
      data-size={size}
      data-slot="button"
      data-variant={variant}
      disabled={isDisabled}
      type={type}
      {...props}
    >
      {loading ? (
        <>
          <span aria-hidden="true" className="invisible inline-flex items-center gap-[inherit]">
            {children}
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <Spinner label={loadingLabel} />
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
