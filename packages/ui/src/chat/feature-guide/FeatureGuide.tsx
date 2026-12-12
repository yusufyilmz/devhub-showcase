"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";
import { Toast } from "../../feedback/toast";
import { Typography } from "../../typography/typography";
import { AgentAvatar, type AgentAvatarAgent } from "../agent-avatar";

export type FeatureGuideStep = {
  id: string;
  title: ReactNode;
  detail: ReactNode;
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
        "flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-md",
        className,
      )}
      data-slot="feature-guide"
      {...props}
    >
      <header className="flex items-start gap-3">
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
          <Button onClick={onDisableTips} size="xs" type="button" variant="ghost">
            {disableTipsLabel}
          </Button>
        )}
      </header>
      {syncError && <Toast description={syncError} title="Progress did not save" type="danger" />}
      <ol className="flex flex-col gap-2">
        {steps.map((step) => (
          <li
            className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3"
            data-used={step.used ? "true" : "false"}
            key={step.id}
          >
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">{step.title}</span>
              <span className="text-xs text-muted-foreground">{step.detail}</span>
            </div>
            {step.used ? (
              <Badge variant="outline">Used</Badge>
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
        ))}
      </ol>
    </section>
  );
}
