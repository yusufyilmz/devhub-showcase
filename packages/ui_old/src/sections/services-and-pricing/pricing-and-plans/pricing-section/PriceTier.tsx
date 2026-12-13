import { cn } from "cn";
import { ArrowUpRight, Check } from "lucide-react";

import { StudioButton } from "../../../../actions/studio-button";
import { Card } from "../../../../cards";
import { isPricingLink } from "../pricing-link";

export type PricingAction = { href: string; label: string };
export type PriceTierProps = {
  title: string;
  price?: string;
  summary?: string;
  features?: readonly string[];
  action?: PricingAction;
  state?: "default" | "featured";
};

export function PriceTier(props: PriceTierProps) {
  return <PriceTierCard {...props} />;
}

export function PriceTierCard({
  action,
  features,
  price,
  state = "default",
  subscription = false,
  summary,
  title,
}: PriceTierProps & { subscription?: boolean }) {
  const styles = tierStyles[subscription ? "subscription" : "commission"][state];
  return (
    <Card
      asChild
      className={cn(
        "flex w-full min-w-0 flex-col items-start gap-sm p-lg wrap-anywhere @lg:p-xl",
        styles.card,
      )}
      interaction="static"
      layout="plain"
    >
      <article data-state={state}>
        <h3 className={styles.title}>{title}</h3>
        {price && <p className={cn("font-semibold tabular-nums", styles.price)}>{price}</p>}
        {summary && <p className={cn("leading-relaxed", styles.summary)}>{summary}</p>}
        {features?.length ? (
          <ul className={cn("m-0 grid w-full list-none gap-s border-t p-0 pt-sm", styles.features)}>
            {[...new Set(features)].map((feature) => (
              <li className={cn("flex items-start gap-xs", styles.feature)} key={feature}>
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {action && isPricingLink(action.href) && (
          <StudioButton
            className="mt-sm h-auto max-w-full whitespace-normal"
            endIcon={subscription ? undefined : <ArrowUpRight />}
            href={action.href}
            variant={styles.action}
          >
            {action.label}
          </StudioButton>
        )}
      </article>
    </Card>
  );
}

const commissionStyle = {
  action: "subtle",
  card: "rounded-xl shadow-lg",
  feature: "text-[1.1875rem]",
  features: "border-border",
  price: "text-[clamp(3rem,16cqi,5.5rem)] leading-none tracking-[-0.04em] text-primary",
  summary: "text-muted-foreground",
  title: "text-[1.625rem] leading-tight font-semibold tracking-tight",
} as const;

const subscriptionStyle = {
  action: "outline",
  card: "rounded-2xl shadow-none",
  feature: "",
  features: "border-border",
  price: "text-[clamp(2.5rem,5cqi,3.5rem)] leading-[1.02] tracking-[-0.035em]",
  summary: "text-muted-foreground",
  title: "text-base font-medium",
} as const;

const tierStyles = {
  commission: {
    default: commissionStyle,
    featured: {
      ...commissionStyle,
      card: "rounded-xl border-primary bg-primary text-primary-foreground shadow-lg",
      features: "border-primary-foreground/30",
      price: "text-[clamp(3rem,16cqi,5.5rem)] leading-none tracking-[-0.04em]",
      summary: "",
    },
  },
  subscription: {
    default: subscriptionStyle,
    featured: {
      ...subscriptionStyle,
      action: "default",
      card: "rounded-2xl border-2 border-primary shadow-none",
      title: "text-base font-medium text-primary",
    },
  },
} as const;
