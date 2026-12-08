"use client";

import { cn } from "cn";
import { ChevronDown, TrendingDown, TrendingUp } from "lucide-react";

import { Button } from "../../actions/button";
import { Badge } from "../../core/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../core/collapsible";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "../card/Card";
import { collapsibleMotionClassName, disclosureCardStyles } from "../styles";
import { CardBase } from "./CardBase";
import type { CardGroupProps, ExpandableItem, FocusItem, MetricItem } from "./types";

export function CardGroup({ className, withExpandable, withFocus, withMetrics }: CardGroupProps) {
  if (withExpandable) {
    return <ExpandableGroup className={className} withExpandable={withExpandable} />;
  }
  if (withFocus) return <FocusGroup className={className} withFocus={withFocus} />;
  if (withMetrics) return <MetricsGroup className={className} withMetrics={withMetrics} />;
  return null;
}

function FocusGroup({
  className,
  withFocus,
}: {
  className?: string;
  withFocus: readonly FocusItem[];
}) {
  return (
    <div className={cn("@container min-w-0", className)}>
      <ul className="group/focus-cards grid min-w-0 grid-cols-1 gap-sm @min-[492px]:grid-cols-2 @min-[744px]:grid-cols-3">
        {withFocus.map((card) => (
          <li
            className="min-w-0 motion-safe:transition-opacity motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-has-[li:hover]/focus-cards:not-hover:opacity-75"
            key={card.src}
          >
            <CardBase
              className="overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]"
              interaction="static"
              layout="plain"
            >
              <figure>
                {/* biome-ignore lint/performance/noImgElement: This component supports arbitrary caller-supplied images. */}
                <img
                  alt={card.alt ?? card.title}
                  className="aspect-video w-full object-cover"
                  loading="lazy"
                  src={card.src}
                />
                <figcaption className="border-t border-border/60 px-md py-sm text-sm font-medium wrap-anywhere">
                  {card.title}
                </figcaption>
              </figure>
            </CardBase>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExpandableGroup({
  className,
  withExpandable,
}: {
  className?: string;
  withExpandable: readonly ExpandableItem[];
}) {
  return (
    <ul className={cn("grid min-w-0 grid-cols-1 gap-2", className)}>
      {withExpandable.map((card) => (
        <li className="min-w-0" key={card.id}>
          <ExpandableRow card={card} />
        </li>
      ))}
    </ul>
  );
}

function ExpandableRow({ card }: { card: ExpandableItem }) {
  return (
    <CardBase asChild interaction="static" layout="plain">
      <Collapsible>
        <h3 className="rounded-[inherit]">
          <CollapsibleTrigger asChild>
            <Button
              aria-label={`View ${card.title}`}
              className={disclosureCardStyles.trigger}
              type="button"
              variant="ghost"
            >
              {card.thumbnail ? (
                // biome-ignore lint/performance/noImgElement: Cards accept portable image sources.
                <img
                  alt=""
                  className="size-10 shrink-0 rounded-md object-cover"
                  src={card.thumbnail}
                />
              ) : null}
              <span className="min-w-0 flex-1 font-medium wrap-anywhere">{card.title}</span>
              <ChevronDown aria-hidden="true" className={disclosureCardStyles.chevron} />
            </Button>
          </CollapsibleTrigger>
        </h3>
        <CollapsibleContent className={collapsibleMotionClassName}>
          <div className={disclosureCardStyles.body}>
            {card.description ? <p className="font-medium">{card.description}</p> : null}
            <div className="text-muted-foreground">{card.content}</div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </CardBase>
  );
}

function MetricsGroup({
  className,
  withMetrics,
}: {
  className?: string;
  withMetrics: readonly MetricItem[];
}) {
  return (
    <div className={cn("@container", className)}>
      <div className="grid grid-cols-1 gap-sm @min-[412px]:grid-cols-2 @min-[836px]:grid-cols-4">
        {withMetrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
    </div>
  );
}

function MetricCard({ metric }: { metric: MetricItem }) {
  const Icon = metric.direction === "down" ? TrendingDown : TrendingUp;
  return (
    <Card className="gap-sm" withHover={false}>
      <CardHeader>
        <CardDescription className="min-w-0 wrap-anywhere">{metric.label}</CardDescription>
        <CardTitle className="text-2xl font-semibold tracking-tight tabular-nums">
          {metric.value}
        </CardTitle>
        <CardAction>
          <Badge>
            <Icon aria-hidden="true" />
            {metric.change}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1 text-sm leading-relaxed wrap-anywhere">
        <div className="font-medium">{metric.trend}</div>
        <div className="text-muted-foreground">{metric.detail}</div>
      </CardFooter>
    </Card>
  );
}
