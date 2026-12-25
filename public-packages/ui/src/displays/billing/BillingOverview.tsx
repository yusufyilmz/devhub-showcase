import { type ReactNode, useId } from "react";

import { Card } from "../../cards/card";
import type { BillingFeature } from "./types";

/** Show plan details, feature availability and metered usage. */
export function BillingOverview({
  title,
  details,
  features,
  footer,
}: {
  title: ReactNode;
  details?: ReactNode;
  features: readonly BillingFeature[];
  footer?: ReactNode;
}) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId}>
      <h3 className="mt-5 mb-2 text-lg leading-[1.65] font-semibold" id={titleId}>
        {title}
      </h3>
      {details}
      {features.map(({ id, label, status, usage }) => (
        <Card asChild key={id} layout="plain">
          <section className="my-4 p-5 shadow-none!">
            <h4 className="mb-2 text-base leading-[1.65] font-semibold">{label}</h4>
            <p>{status}</p>
            {usage && (
              <>
                <p>{usage.description}</p>
                <progress
                  aria-label={usage.label}
                  className="h-2 w-full max-w-80 accent-[var(--primary)]"
                  max={Math.max(1, usage.max)}
                  value={Math.max(0, Math.min(usage.value, usage.max))}
                />
              </>
            )}
          </section>
        </Card>
      ))}
      {footer}
    </section>
  );
}
