import "./offer-comparison.css";

import { useId } from "react";

import { StudioButton, type StudioButtonProps } from "../../../../actions/studio-button";
import { SectionHeading } from "../../../../typography";
import { isPricingLink } from "../pricing-link";

type Offer = {
  id: string;
  title: string;
  price?: string;
  period?: string;
  description?: string;
  action?: { href: string; label: string; variant?: StudioButtonProps["variant"] };
};

type OfferValue = string | boolean | null | undefined;

export type OfferComparisonSectionProps = {
  id?: string;
  title: string;
  description?: string;
  eyebrow?: string;
  comparisonGuidance?: string;
  priceNote?: string;
  offers: readonly [Offer, Offer];
  features: readonly {
    id: string;
    label: string;
    values: readonly [OfferValue, OfferValue];
  }[];
  labels: {
    comparison: string;
    features: string;
    actions: string;
    included: string;
    excluded: string;
    missing: string;
  };
};

function offerValue(value: OfferValue, labels: OfferComparisonSectionProps["labels"]) {
  if (value === true) return labels.included;
  if (value === false) return labels.excluded;
  return value?.trim() || labels.missing;
}

export function OfferComparisonSection({
  comparisonGuidance,
  description,
  eyebrow,
  features,
  id,
  labels,
  offers,
  priceNote,
  title,
}: OfferComparisonSectionProps) {
  const headingId = useId();
  const validActions = offers.map(({ action }) =>
    action && isPricingLink(action.href) ? action : null,
  );
  return (
    <section
      aria-labelledby={headingId}
      className="offer-comparison-section grid min-w-0 wrap-anywhere"
      data-section-layout="offer-comparison"
      data-section-type="plans"
      id={id}
    >
      <SectionHeading
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
      />
      {/* biome-ignore lint/a11y/noRedundantRoles: Keep table semantics with compact CSS grid in Safari. */}
      <table aria-label={labels.comparison} className="offer-comparison-table" role="table">
        <thead>
          <tr className="offer-comparison-row offer-comparison-header">
            <th className="offer-comparison-features-label" scope="col">
              {labels.features}
              {comparisonGuidance && (
                <span className="offer-comparison-guidance">{comparisonGuidance}</span>
              )}
            </th>
            {offers.map((offer, index) => (
              <th className="offer-comparison-offer" key={offer.id} scope="col">
                <span className="font-semibold">{offer.title}</span>
                {offer.price && (
                  <p className="flex flex-wrap items-baseline gap-xs">
                    <span className="font-normal text-primary">{offer.price}</span>
                    {offer.period && (
                      <span className="text-sm text-muted-foreground">{offer.period}</span>
                    )}
                  </p>
                )}
                {offer.description && (
                  <p className="text-sm text-muted-foreground">{offer.description}</p>
                )}
                {validActions[index] && (
                  <StudioButton
                    className="h-auto min-h-9 w-fit max-w-full whitespace-normal"
                    href={validActions[index].href}
                    variant={validActions[index].variant ?? "primary"}
                  >
                    {validActions[index].label}
                  </StudioButton>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr className="offer-comparison-row" key={feature.id}>
              <th className="offer-comparison-row-label font-medium" scope="row">
                {feature.label}
              </th>
              {offers.map((offer, index) => (
                <td className="text-muted-foreground" key={offer.id}>
                  {offerValue(feature.values[index], labels)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {priceNote && <p className="text-muted-foreground">{priceNote}</p>}
    </section>
  );
}
