"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { BellOff } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { LightingLayer } from "../../effects/surface/LightingLayer";
import {
  effectCompositionNames,
  resolveSurface,
  surfaceAttributes,
} from "../../effects/surface/surface";
import type { EffectComposition } from "../../effects/surface/types";
import { Badge } from "../../feedback/badge";
import { Toast } from "../../feedback/toast";
import { EffectLayer } from "../../layout/background/EffectLayers";
import { Typography } from "../../typography/typography";
import { AgentAvatar, type AgentAvatarAgent } from "../agent-avatar";

export type FeatureGuideStep = {
  id: string;
  title: ReactNode;
  detail: ReactNode;
  composition?: EffectComposition;
  used?: boolean;
};

export type FeatureGuideProps = Omit<ComponentProps<"section">, "children" | "title"> & {
  agent?: AgentAvatarAgent;
  /** Heading of the guide, such as "Build your portfolio". */
  title: ReactNode;
  /** Short line under the heading, such as "Unfinished features are suggested first." */
  description?: ReactNode;
  steps: readonly FeatureGuideStep[];
  /** Called with the step id when the person marks a step as used. */
  onMarkUsed?: (id: string) => void;
  /** Turns off automatic tips. The button is hidden when no handler is given. */
  onDisableTips?: () => void;
  disableTipsLabel?: string;
  /** When set, shows a danger notice that progress could not be saved. */
  syncError?: ReactNode;
};

/**
 * A short list of features to try next. Used steps show a badge, unused steps offer a
 * button to mark them as used, and the guide can be turned off.
 */
export function FeatureGuide({
  agent = "studio",
  title,
  description,
  steps,
  onMarkUsed,
  onDisableTips,
  disableTipsLabel = "Turn off automatic tips",
  syncError,
  className,
  ...props
}: FeatureGuideProps) {
  return (
    <section
      className={cn(
        "@container motion-safe:motion-slide flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-md",
        className,
      )}
      data-slot="feature-guide"
      {...props}
    >
      <header className="flex flex-wrap items-start gap-3">
        <AgentAvatar agent={agent} className="size-10 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Typography as="h2" className="text-base font-semibold text-foreground" variant="inherit">
            {title}
          </Typography>
          {description && (
            <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
              {description}
            </Typography>
          )}
        </div>
        {onDisableTips && (
          <Button
            aria-label={disableTipsLabel}
            onClick={onDisableTips}
            presentation="icon"
            size="sm"
            title={disableTipsLabel}
            type="button"
            variant="ghost"
          >
            <BellOff aria-hidden="true" />
          </Button>
        )}
      </header>
      {syncError && <Toast description={syncError} title="Progress did not save" type="danger" />}
      <ol className="motion-safe:motion-stagger flex flex-col gap-2">
        {steps.map((step, index) => {
          const surface = resolveSurface({
            composition:
              step.composition ?? effectCompositionNames[index % effectCompositionNames.length],
          });
          return (
            <li
              {...surfaceAttributes(surface)}
              className="relative isolate flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-background p-3 data-[used=true]:border-primary/25 data-[used=true]:bg-primary/5 focus-within:border-primary/40 motion-safe:transition-colors @max-xs:flex-col @max-xs:items-start"
              data-used={step.used ? "true" : "false"}
              key={step.id}
              style={{ "--motion-index": Math.min(index, 5) } as CSSProperties}
            >
              {surface.effect !== "none" && <EffectLayer effect={surface.effect} />}
              <LightingLayer lighting={surface.lighting} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">{step.title}</span>
                <span className="text-xs text-muted-foreground">{step.detail}</span>
              </div>
              {step.used ? (
                <Badge className="motion-safe:motion-reveal bg-card" variant="outline">
                  Used
                </Badge>
              ) : (
                onMarkUsed && (
                  <Button
                    onClick={() => onMarkUsed(step.id)}
                    size="xs"
                    type="button"
                    variant="outline"
                  >
                    Mark as used
                  </Button>
                )
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
