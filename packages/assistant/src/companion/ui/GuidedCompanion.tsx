"use client";

import { useMemo, useRef, useState } from "react";

import { BookOpen } from "lucide-react";

import { useMessages } from "@internal/config/i18n/react";
import { AgentCompanion } from "@mydevstudio/ui/agent-companion";
import { AgentNotice } from "@mydevstudio/ui/agent-notice";
import { Button } from "@mydevstudio/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@mydevstudio/ui/dialog";
import { FeatureGuide } from "@mydevstudio/ui/feature-guide";

import type { AgentCompanionProps, AgentFeature, AgentGuide } from "../types";
import { useActivity } from "../use-activity";
import { useFeatureProgress } from "../use-feature-progress";
import { useFeatureTips } from "../use-feature-tips";

const noFeatures: readonly AgentFeature[] = [];

function useAgentGuide(guide: AgentGuide | undefined, blocked: boolean) {
  const [guideOpen, setGuideOpen] = useState(false);
  const bubble = useRef<HTMLDivElement>(null);
  const progress = useFeatureProgress(guide);
  const localFeatures = guide?.features ?? noFeatures;
  const features = useMemo(() => {
    if (!progress.features.length || guide?.preferLocalCopy) return localFeatures;
    const local = new Map(localFeatures.map((feature) => [feature.id, feature]));
    return progress.features.map((feature) => ({
      ...local.get(feature.id),
      ...feature,
      action: local.get(feature.id)?.action,
    }));
  }, [guide?.preferLocalCopy, localFeatures, progress.features]);
  const done =
    features.length > 0 && features.every((feature) => progress.completed.includes(feature.id));
  const suggestions = useMemo(
    () => [...(guide?.suggestions ?? []), ...(done ? (guide?.followUps ?? []) : [])],
    [done, guide?.followUps, guide?.suggestions],
  );
  const tips = useFeatureTips({
    blocked:
      blocked || guideOpen || Boolean(guide?.progressHref && !progress.loaded && !progress.error),
    bubble,
    completed: progress.completed,
    guide: guide && {
      ...guide,
      features,
      id: progress.scope ? `${guide.id}:${progress.scope}` : guide.id,
      suggestions,
    },
  });
  return { bubble, features, guideOpen, progress, setGuideOpen, tips };
}

function GuideDialog({
  guide,
  agent,
  state,
  activity,
}: {
  activity: ReturnType<typeof useActivity>;
  guide: AgentGuide;
  agent: AgentCompanionProps["agent"];
  state: ReturnType<typeof useAgentGuide>;
}) {
  const copy = useMessages().chat.companion;
  const { features, progress, tips, guideOpen, setGuideOpen } = state;
  const count = features.filter(({ id }) => progress.completed.includes(id)).length;
  const groups = Map.groupBy(features, (feature) => feature.group);
  return (
    <Dialog onOpenChange={setGuideOpen} open={guideOpen}>
      <DialogTrigger asChild>
        <Button
          aria-label={copy.guide}
          data-slot="agent-companion-control"
          title={copy.guide}
          type="button"
          unstyled
        >
          <BookOpen aria-hidden="true" size={17} />
        </Button>
      </DialogTrigger>
      <DialogContent
        bodyClassName="grid gap-3"
        description={
          guide.progressHref
            ? `${count} of ${features.length} features used. Unfinished features are suggested first.`
            : copy.explore
        }
        title={guide.title}
      >
        {(agent === "studio" || agent === "neutral") && (
          <>
            {activity.history.length > 0 && (
              <section className="grid gap-xs">
                <h3 className="font-semibold">{copy.recent}</h3>
                {activity.history.map((event) => (
                  <div
                    className="flex flex-wrap items-center justify-between gap-xs text-sm"
                    key={event.id}
                  >
                    <span>
                      {event.title} · {new Date(event.occurredAt).toLocaleString()}
                    </span>
                    {event.action ? (
                      <Button
                        href={event.action.href}
                        onClick={() => activity.read(event.id)}
                        variant="link"
                      >
                        {event.action.label}
                      </Button>
                    ) : (
                      event.message
                    )}
                  </div>
                ))}
              </section>
            )}
            {activity.more && !activity.error && (
              <Button
                disabled={activity.loading}
                onClick={activity.more}
                type="button"
                variant="link"
              >
                {copy.older}
              </Button>
            )}
            {activity.error && (
              <p role="status">
                {copy.failed}{" "}
                <Button onClick={activity.retry} variant="link">
                  {copy.retry}
                </Button>
              </p>
            )}
            <Button onClick={activity.snooze} type="button" variant="outline">
              {activity.snoozed ? copy.resume : copy.snooze}
            </Button>
          </>
        )}
        <Button onClick={() => tips.setEnabled(!tips.enabled)} type="button" variant="outline">
          {tips.enabled ? copy.disable : copy.enable}
        </Button>
        {progress.error && (
          <div role="status">
            Couldn’t sync your progress.{" "}
            <Button onClick={progress.retry} type="button" variant="outline">
              Try again
            </Button>
          </div>
        )}
        {[...groups].map(([group, items]) => (
          <FeatureGuide
            agent={agent}
            key={group}
            onMarkUsed={progress.loaded ? progress.complete : undefined}
            steps={items.map(({ id, title, message, action }) => ({
              detail: (
                <>
                  {message}
                  {action && (
                    <span className="mt-2 block">
                      {"href" in action ? (
                        <Button
                          href={action.href}
                          onClick={() => setGuideOpen(false)}
                          variant="link"
                        >
                          {action.label}
                        </Button>
                      ) : (
                        <Button
                          onClick={() => {
                            setGuideOpen(false);
                            action.onSelect();
                          }}
                          type="button"
                          variant="link"
                        >
                          {action.label}
                        </Button>
                      )}
                    </span>
                  )}
                </>
              ),
              id,
              title,
              used: progress.completed.includes(id),
            }))}
            title={group}
          />
        ))}
      </DialogContent>
    </Dialog>
  );
}

export function GuidedCompanion(props: AgentCompanionProps) {
  return <CompanionSession key={`${props.agent}:${props.scope ?? ""}`} {...props} />;
}
function CompanionSession({
  agent,
  label,
  href,
  onOpen,
  notice,
  feed,
  scope,
  guide,
  autoTips = true,
  defaultSide = "left",
  ...props
}: AgentCompanionProps) {
  const [dismissedId, setDismissedId] = useState<string>();
  const copy = useMessages().chat.companion;
  const direct = notice && notice.id !== dismissedId ? notice : undefined;
  const activity = useActivity(
    scope ?? (agent === "studio" ? guide?.id : undefined),
    feed,
    !!guide?.paused || !!direct,
    agent,
  );
  const visibleNotice = direct ?? activity.current;
  const state = useAgentGuide(guide, Boolean(visibleNotice) || !autoTips || activity.paused);
  const current = visibleNotice ?? state.tips.tip;
  const action = current?.action;
  return (
    <AgentCompanion
      {...props}
      activity={props.activity ?? (current ? "listening" : "idle")}
      agent={agent}
      defaultSide={defaultSide}
      extraControls={
        guide && <GuideDialog activity={activity} agent={agent} guide={guide} state={state} />
      }
      href={href}
      labels={copy}
      name={label}
      notice={
        current && (
          <AgentNotice
            actionLabel={action?.label}
            dismissLabel={visibleNotice ? copy.dismiss : copy.dismissTip}
            key={current.id}
            message={current.message}
            onAction={
              action &&
              (() => {
                if (!visibleNotice) state.tips.dismiss();
                else if (!direct) activity.dismiss();
                if ("href" in action) window.location.assign(action.href);
                else action.onSelect();
              })
            }
            onDismiss={
              direct
                ? () => setDismissedId(direct.id)
                : visibleNotice
                  ? activity.dismiss
                  : state.tips.dismiss
            }
            ref={state.bubble}
            role={visibleNotice && visibleNotice.announce !== false ? "status" : undefined}
            title={current.title}
            type={visibleNotice ? "notification" : "tip"}
          />
        )
      }
      onOpen={onOpen}
      unread={activity.unread}
    />
  );
}
