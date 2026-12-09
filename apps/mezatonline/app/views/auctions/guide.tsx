"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useId, useRef, useState } from "react";

import { ChevronDown, Gavel } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { type AuctionGuideSettings, auctionGuideStorage } from "@/app/runtime/storage";

import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { shellWidthClassName } from "../../layout/page/shell-layout";
import { type GuideEvent, guideRoute, selectGuideTip, todaySettings } from "./guide-tips";

type GuideProps = {
  event?: GuideEvent;
  labels: Messages["auctionGuide"];
  locale: Locale;
  signedIn: boolean;
};

export function AuctionGuide(props: GuideProps) {
  const path = usePathname()?.slice(props.locale.length + 1) ?? "";
  const route = guideRoute(path, useSearchParams()?.has("lot") ?? false);
  if (route === "checkout") return null;
  return <GuideDock key={`${path}:${route}:${props.signedIn}`} route={route} {...props} />;
}

function GuideDock({
  event,
  labels,
  locale,
  route,
  signedIn,
}: GuideProps & {
  route: ReturnType<typeof guideRoute>;
}) {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<AuctionGuideSettings>();
  const [active, setActive] = useState<ReturnType<typeof selectGuideTip>>();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useId();

  function save(newSettings: AuctionGuideSettings) {
    auctionGuideStorage.write(newSettings);
    setSettings(newSettings);
  }

  function show(current: AuctionGuideSettings) {
    const now = Date.now();
    const today = todaySettings(current, now);
    const tip = selectGuideTip({ event, now, route, settings: today, signedIn });
    setActive(tip);
    save(tip ? { ...today, seen: [...today.seen, tip.id] } : today);
  }

  function toggle() {
    if (!open) show(auctionGuideStorage.read());
    setOpen(!open);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  const copy = active ? labels.tips[active.id] : undefined;
  return (
    <aside
      aria-label={labels.label}
      className={`${shellWidthClassName} flex flex-col items-end gap-2 pb-3`}
    >
      <Button
        aria-controls={panel}
        aria-expanded={open}
        className="gap-2 rounded-full"
        onClick={toggle}
        ref={trigger}
        type="button"
        variant="outline"
      >
        <DecorativeIcon icon={Gavel} size={16} />
        {labels.label}
        <DecorativeIcon icon={ChevronDown} size={16} />
      </Button>
      <div
        className="w-full max-w-sm rounded-xl border bg-card p-4 text-card-foreground shadow-sm"
        hidden={!open}
        id={panel}
      >
        {settings && (
          <>
            {active && copy ? (
              <div className="grid gap-2">
                <h2 className="text-sm font-semibold">{copy.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{copy.message}</p>
                <Button asChild className="justify-self-start" size="sm" variant="secondary">
                  <Link
                    href={
                      active.destination.startsWith("#")
                        ? active.destination
                        : `/${locale}${active.destination}`
                    }
                    onClick={close}
                  >
                    {copy.action}
                  </Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {settings.enabled ? labels.noTip : labels.muted}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-1 border-t pt-2">
              <Button onClick={close} size="sm" type="button" variant="ghost">
                {active ? labels.dismiss : labels.close}
              </Button>
              {settings.enabled && active && (
                <Button
                  onClick={() => {
                    save({ ...settings, snoozedUntil: Date.now() + 60 * 60 * 1_000 });
                    close();
                  }}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  {labels.snooze}
                </Button>
              )}
              <Button
                onClick={() => {
                  const next = { ...settings, enabled: !settings.enabled, snoozedUntil: 0 };
                  if (next.enabled) {
                    show(next);
                  } else {
                    setActive(undefined);
                    save(next);
                  }
                }}
                size="sm"
                type="button"
                variant="ghost"
              >
                {settings.enabled ? labels.mute : labels.unmute}
              </Button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
