import type { ReactNode } from "react";

import type { Messages } from "@mezatonline/i18n";

import { CardSpotlight } from "../../components/card-spotlight";
import { Section } from "../../sections/section";

type HomeLabels = Messages["marketplaceHome"];

export function MarketplaceFeatures({
  className,
  labels,
}: {
  className?: string;
  labels: HomeLabels;
}) {
  const features = labels.features;
  const { invites, locales, serverBids } = features.items;

  return (
    <Section
      className={className}
      eyebrow={features.eyebrow}
      sectionId="pilot-features"
      subtitle={features.description}
      title={features.title}
    >
      <ul
        aria-label={features.label}
        className="group/focus-cards m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
      >
        <li className={featureItemClassName}>
          <FeatureCard>
            <h3 className={featureTitleClassName}>
              {invites.headline[0]}
              <br />
              {invites.headline[1]}
            </h3>
            <div className="flex items-center gap-4 rounded-lg border border-border bg-background/40 p-5">
              <span aria-hidden="true" className="text-2xl leading-none text-primary">
                ↗
              </span>
              <div className="min-w-0">
                <small className="font-mono text-[0.65rem] tracking-[0.14em] text-muted-foreground uppercase">
                  {invites.linkLabel}
                </small>
                <p className="m-0 mt-1 font-mono text-xs leading-relaxed wrap-anywhere text-foreground">
                  {invites.linkHost}
                  <strong className="font-normal text-primary">{invites.linkName}</strong>
                </p>
              </div>
            </div>
            <p className={featureBodyClassName}>{invites.body}</p>
          </FeatureCard>
        </li>
        <li className={featureItemClassName}>
          <FeatureCard>
            <div aria-hidden="true" className="flex items-center gap-2 py-2">
              <span className="size-6 rounded-full bg-primary shadow-[0_0_0_5px_color-mix(in_srgb,var(--primary)_12%,transparent)]" />
              <span className="size-6 rounded-full bg-brand-accent shadow-[0_0_0_5px_color-mix(in_srgb,var(--brand-accent)_12%,transparent)]" />
              <span className="size-6 rounded-full bg-brand-highlight shadow-[0_0_0_5px_color-mix(in_srgb,var(--brand-highlight)_18%,transparent)]" />
              <div className="ml-auto text-right font-display text-5xl leading-none tracking-[-0.06em] text-muted-foreground/70">
                {locales.styleLead}
                <span className="mt-1 block text-4xl tracking-[-0.04em] text-primary">
                  {locales.styleAccent}
                </span>
              </div>
            </div>
            <h3 className={featureTitleClassName}>{locales.headline[0]}</h3>
            <p className={featureBodyClassName}>{locales.body}</p>
          </FeatureCard>
        </li>
        <li className={featureItemClassName}>
          <FeatureCard>
            <div className="flex items-center gap-5">
              <div
                aria-hidden="true"
                className="flex h-[5.5rem] w-16 shrink-0 items-end justify-between rounded-md rounded-tr-2xl border border-primary/45 bg-primary/10 px-2.5 py-2.5 text-primary"
              >
                <span className="font-mono text-[0.65rem] tracking-wide">
                  {serverBids.fileLabel}
                </span>
                <span className="text-lg leading-none">↗</span>
              </div>
              <h3 className={featureTitleClassName}>
                {serverBids.headline[0]}
                <br />
                {serverBids.headline[1]}
              </h3>
            </div>
            <p className={featureBodyClassName}>{serverBids.body}</p>
          </FeatureCard>
        </li>
        {[features.items.join, features.items.drafts, features.items.publish].map((item) => (
          <li className={featureItemClassName} key={item.title}>
            <FeatureCard>
              <h3 className={featureTitleClassName}>
                {item.headline.map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </h3>
              <p className={featureBodyClassName}>{item.body}</p>
            </FeatureCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const featureItemClassName =
  "min-w-0 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-has-[li:hover]/focus-cards:not-hover:opacity-55";

const featureTitleClassName =
  "m-0 font-display text-[1.65rem] leading-tight font-medium tracking-[-0.04em]";

const featureBodyClassName = "m-0 max-w-[24rem] text-sm leading-relaxed text-muted-foreground";

function FeatureCard({ children }: { children: ReactNode }) {
  return (
    <CardSpotlight backdrop="accent" className="h-full rounded-3xl p-0">
      <article className="relative z-10 flex h-full flex-col gap-5 p-7 sm:p-8">{children}</article>
    </CardSpotlight>
  );
}
