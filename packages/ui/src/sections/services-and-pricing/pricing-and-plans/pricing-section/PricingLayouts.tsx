import { useId } from "react";

import { cn } from "cn";

import { StudioButton } from "../../../../actions/studio-button";
import { Card } from "../../../../cards";
import type { SectionProps } from "../../../types";
import { ServicesPackages } from "../../services/ServicesLayouts";
import { isPricingLink } from "../pricing-link";
import { PriceTierCard, type PriceTierProps, type PricingAction } from "./PriceTier";

type PricingHeading = { id?: string; title: string };
type PricingPackage = Pick<
  SectionProps["section"]["items"][number],
  "id" | "title" | "body" | "details" | "value"
>;

export type PricingLayoutsProps = PricingHeading &
  (
    | { layout: "event-tickets"; action?: PricingAction; note?: string }
    | {
        layout: "training-programmes";
        programmes: readonly {
          id: string;
          title: string;
          description?: string;
          duration?: string;
        }[];
      }
    | {
        layout: "service-packages";
        packages: readonly PricingPackage[];
        description?: string;
        language?: SectionProps["language"];
      }
    | {
        layout: "subscription-tiers";
        tiers: readonly (PriceTierProps & { id: string })[];
        description?: string;
      }
  );

export function PricingLayouts(props: PricingLayoutsProps) {
  const generatedId = useId();
  if (props.layout === "service-packages") {
    return (
      <ServicesPackages
        language={props.language}
        section={{
          id: `custom-${props.id ?? generatedId}`,
          items: props.packages.map((item) => ({ ...item, url: "" })),
          options: { description: props.description },
          renderer: "cards",
          sectionType: "services",
          title: props.title,
          visible: true,
        }}
      />
    );
  }

  return (
    <section
      aria-label={props.title}
      className="@container w-full min-w-0 scroll-mt-24 wrap-anywhere"
      data-section-layout={props.layout}
      data-section-type="pricing"
      id={props.id}
    >
      {props.layout === "event-tickets" && (
        <div className="grid justify-items-center gap-md px-md py-3xl text-center @lg:px-3xl @lg:py-[6rem]">
          <h2 className="text-[clamp(1.875rem,5cqi,3rem)] leading-tight font-black tracking-tight">
            {props.title}
          </h2>
          {props.action && isPricingLink(props.action.href) && (
            <StudioButton
              className="h-auto min-h-12 whitespace-normal"
              href={props.action.href}
              variant="primary"
            >
              {props.action.label}
            </StudioButton>
          )}
          {props.note && (
            <p className="font-mono text-xs leading-relaxed text-muted-foreground">{props.note}</p>
          )}
        </div>
      )}
      {props.layout === "training-programmes" && (
        <div className="grid gap-md px-md py-3xl @lg:gap-xl @lg:px-3xl @lg:py-[6rem]">
          <h2 className="text-[clamp(2rem,6cqi,3.5rem)] leading-none font-black tracking-tight uppercase">
            {props.title}
          </h2>
          <div className="grid items-start gap-sm @3xl:grid-cols-3 @3xl:gap-lg">
            {props.programmes.map(({ description, duration, id, title }, index) => (
              <Card
                asChild
                className="grid gap-sm rounded-none border-0 p-lg shadow-none @lg:p-xl"
                interaction="static"
                key={id}
                layout="plain"
              >
                <article>
                  {" "}
                  <p
                    aria-hidden="true"
                    className="text-[clamp(3rem,7cqi,4.5rem)] leading-none font-black tracking-tight text-primary"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-[1.625rem] leading-tight font-semibold">{title}</h3>
                  {description && (
                    <p className="leading-relaxed text-muted-foreground">{description}</p>
                  )}
                  {duration && (
                    <p className="border-t border-border pt-sm font-mono text-sm">{duration}</p>
                  )}
                </article>
              </Card>
            ))}
          </div>
        </div>
      )}
      {props.layout === "subscription-tiers" && (
        <div className="grid gap-md px-md py-2xl @lg:px-3xl @lg:pt-[5rem] @lg:pb-3xl">
          <h2 className="text-center text-[clamp(2.25rem,6cqi,4.5rem)] leading-none font-semibold tracking-tight">
            {props.title}
          </h2>
          {props.description && (
            <p className="text-center text-muted-foreground">{props.description}</p>
          )}
          <div
            className={cn(
              "grid items-start gap-sm pt-lg @3xl:gap-lg",
              props.tiers.length === 2 ? "@3xl:grid-cols-2" : "@3xl:grid-cols-3",
            )}
          >
            {props.tiers.map(({ id, ...tier }) => (
              <PriceTierCard {...tier} key={id} subscription />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
