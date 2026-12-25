import { Fragment, type ReactNode } from "react";

import { Button } from "../../actions/button";
import type { BillingAction } from "./types";

/** Show plan and account actions with busy, disabled and error states. */
export function BillingActions({
  actions,
  busy = false,
  error,
  errorLabel,
}: {
  actions: readonly BillingAction[];
  busy?: boolean;
  error?: ReactNode;
  errorLabel?: string;
}) {
  return (
    <>
      {actions.map(({ id, disabled, label, onClick, variant, description }, index) => (
        <Fragment key={id}>
          <Button
            className={!description && index < actions.length - 1 ? "mr-2" : undefined}
            disabled={busy || disabled}
            onClick={onClick}
            type="button"
            variant={variant}
          >
            {label}
          </Button>
          {description && <p>{description}</p>}
        </Fragment>
      ))}
      {error && (
        <p aria-label={errorLabel} role="alert">
          {error}
        </p>
      )}
    </>
  );
}
