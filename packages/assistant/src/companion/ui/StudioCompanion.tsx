"use client";
import { useMemo, useSyncExternalStore } from "react";

import { getMessages, type Locale } from "@internal/config/i18n";
import { useLocale } from "@internal/config/i18n/react";

import { accountPreferenceSession } from "../account-preference-session";
import { companionStorage } from "../companion-storage";
import { studioHomeGuide, studioPublicGuide } from "../guides";
import type { AgentGuide, AgentNotice, CompanionFeed } from "../types";
import { GuidedCompanion } from "./GuidedCompanion";

const hidden = () => !!companionStorage.readLayout("studio")?.hidden;
export function StudioCompanion({
  signedIn = false,
  onLoginPage = false,
  autoTips,
  paused,
  defaultSide = "right",
  locale,
  origin,
  editor,
}: {
  signedIn?: boolean;
  onLoginPage?: boolean;
  autoTips?: boolean;
  /** Keep tips and unread activity in the guide while the workspace needs the screen. */
  paused?: boolean;
  defaultSide?: "left" | "right";
  locale?: Locale;
  origin?: string;
  editor?: { guide?: AgentGuide; notice?: AgentNotice; className?: string };
}) {
  const contextLocale = useLocale();
  const language = locale ?? contextLocale;
  const copy = getMessages(language).chat.companion;
  const scope = useSyncExternalStore(
    accountPreferenceSession.subscribe,
    accountPreferenceSession.scope,
    () => undefined,
  );
  const off = useSyncExternalStore(accountPreferenceSession.subscribe, hidden, () => false);
  const feed = useMemo<CompanionFeed>(
    () => async (signal, cursor) => {
      const query = cursor ? `&cursor=${encodeURIComponent(cursor)}` : "";
      const response = await fetch(`/api/companion-progress?events=1${query}`, {
        cache: "no-store",
        signal,
      });
      if (!response.ok) throw new Error("Notifications unavailable");
      const result: {
        cursor?: string;
        scope: string;
        events: { id: string; occurredAt: number }[];
      } = await response.json();
      return {
        cursor: result.cursor,
        events: result.events.map((event) => ({
          ...event,
          action: { href: "/studio/jobs", label: copy.review },
          category: "jobs",
          message: copy.matches,
          priority: 1,
          title: copy.job,
        })),
        scope: result.scope,
      };
    },
    [copy],
  );
  const guide = useMemo(() => {
    const base = signedIn ? studioHomeGuide : studioPublicGuide;
    const features = [
      {
        action: { href: signedIn ? "/studio" : "/login", label: copy.workspace },
        context: "Home",
        group: "Studio",
        id: "workspace",
        message: copy.workspaceTip,
        title: copy.workspace,
      },
      {
        action: { href: language === "tr" ? "/tr#examples" : "/#examples", label: copy.examples },
        context: "Home",
        group: "Studio",
        id: "examples",
        message: copy.exampleTip,
        title: copy.examples,
      },
    ];
    return {
      ...base,
      features: !signedIn || language === "tr" ? features : base.features,
      paused,
      preferLocalCopy: language === "tr",
      title: copy.guideTitle,
    };
  }, [copy, language, paused, signedIn]);
  if (off) return null;
  const chat = origin ? `/studio/chat?from=${encodeURIComponent(origin)}` : "/studio/chat";
  return (
    <GuidedCompanion
      agent="studio"
      autoTips={autoTips}
      className={editor?.className}
      defaultSide={defaultSide}
      feed={signedIn && scope ? feed : undefined}
      guide={editor ? editor.guide : guide}
      href={
        signedIn || editor
          ? chat
          : onLoginPage
            ? "/#features"
            : language === "tr"
              ? "/tr?chat=preview"
              : "/?chat=preview"
      }
      label={onLoginPage ? copy.examples : copy.open}
      notice={editor?.notice}
      scope={signedIn ? scope : "guest"}
      zoomControls
    />
  );
}
