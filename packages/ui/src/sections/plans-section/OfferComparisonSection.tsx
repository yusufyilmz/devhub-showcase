import "./offer-comparison.css";

import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../actions/studio-button";
import { SectionHeading } from "../../typography";

type Offer = {
  id: string;
  title: string;
  price?: string;
  period?: string;
  description?: string;
  action?: { href: string; label: string };
};

type OfferValue = string | boolean | null | undefined;

export type OfferComparisonSectionProps = {
  id?: string;
  title: string;
  description?: string;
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
  description,
  features,
  id,
  labels,
  offers,
  title,
}: OfferComparisonSectionProps) {
  const headingId = useId();
  const validActions = offers.map(({ action }) =>
    action && safeLink(action.href) ? action : null,
  );
  return (
    <section
      aria-labelledby={headingId}
      className="offer-comparison-section grid min-w-0 gap-lg py-xl wrap-anywhere"
      data-section-layout="offer-comparison"
      data-section-type="plans"
      id={id}
    >
      <SectionHeading description={description} id={headingId} level={2} title={title} />
      {/* biome-ignore lint/a11y/noRedundantRoles: Keep table semantics with compact CSS grid in Safari. */}
      <table aria-label={labels.comparison} className="offer-comparison-table" role="table">
        <thead>
          <tr className="offer-comparison-row offer-comparison-header">
            <th className="offer-comparison-features-label" scope="col">
              {labels.features}
            </th>
            {offers.map((offer) => (
              <th className="grid min-w-0 content-start gap-xs" key={offer.id} scope="col">
                <span className="font-semibold">{offer.title}</span>
                {offer.price && (
                  <p className="flex flex-wrap items-baseline gap-xs">
                    <strong className="text-xl">{offer.price}</strong>
                    {offer.period && (
                      <span className="text-sm text-muted-foreground">{offer.period}</span>
                    )}
                  </p>
                )}
                {offer.description && (
                  <p className="text-sm text-muted-foreground">{offer.description}</p>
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
        {validActions.some(Boolean) && (
          <tfoot>
            <tr className="offer-comparison-row offer-comparison-footer">
              <th className="offer-comparison-features-label" scope="row">
                {labels.actions}
              </th>
              {offers.map((offer, index) => {
                const action = validActions[index];
                return (
                  <td key={offer.id}>
                    {action && (
                      <StudioButton fullWidth href={action.href} size="sm" variant="primary">
                        {action.label}
                      </StudioButton>
                    )}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        )}
      </table>
    </section>
  );
}
