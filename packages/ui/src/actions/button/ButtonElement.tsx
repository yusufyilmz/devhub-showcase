import type { ComponentProps } from "react";

import { Spinner } from "../../feedback/spinner";

type ButtonElementProps = ComponentProps<"button"> & {
  loading?: boolean;
  loadingLabel?: string;
  showLoadingIndicator?: boolean;
};

export function ButtonElement({
  children,
  disabled,
  loading = false,
  loadingLabel,
  showLoadingIndicator = true,
  type = "button",
  ...props
}: ButtonElementProps) {
  return (
    <button aria-busy={loading || undefined} disabled={disabled || loading} type={type} {...props}>
      {loading && showLoadingIndicator ? (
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
