"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import type { PortfolioProfile, PortfolioType } from "@internal/types";
import { Dialog, DialogPanel } from "@mystudio/ui/dialog";

import type { SetupPosition } from "@/lib/pageforge/portfolios/editor/portfolio-setup/steps";

import { SetupActions } from "./portfolio-setup/Actions";
import { SetupHeader } from "./portfolio-setup/Header";
import { SetupStageContent } from "./portfolio-setup/StageContent";

export type { SetupPosition } from "@/lib/pageforge/portfolios/editor/portfolio-setup/steps";

function basicsComplete(profile: PortfolioProfile) {
  return Boolean(
    profile.name.trim() &&
      profile.name.trim() !== "Your name" &&
      profile.title.trim() &&
      profile.title.trim() !== "Add your professional title",
  );
}

export function PortfolioSetup({
  position,
  onPosition,
  profile,
  onChange,
  profession,
  onProfession,
  preview,
  assistant,
  recovery,
  onClose,
  onSave,
  busy,
  stale,
  error,
}: {
  position: SetupPosition;
  onPosition: (position: SetupPosition) => void;
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
  profession: PortfolioType;
  onProfession: (profession: PortfolioType) => void;
  preview: ReactNode;
  assistant?: ReactNode;
  recovery: ReactNode;
  onClose: () => void;
  onSave: () => void;
  busy: boolean;
  stale: boolean;
  error: string;
}) {
  const { stage, section } = position;
  const body = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [cvApplied, setCvApplied] = useState(false);
  const ready = basicsComplete(profile);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reset focus and scrolling on each stage or section change.
  useEffect(() => {
    body.current?.scrollTo?.({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [stage, section]);

  function go(next: number, detail = 0) {
    onPosition({ section: detail, stage: next });
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
      open
    >
      <DialogPanel
        className="setup-dialog portfolio-setup grid w-[calc(100%-2rem)] sm:max-w-none md:max-w-5xl grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] rounded-xl border-border bg-card p-0 text-foreground max-[767px]:h-dvh max-[767px]:max-h-dvh max-[767px]:w-screen max-[767px]:max-w-screen max-[767px]:rounded-none"
        onEscapeKeyDown={(event) => {
          if (busy) event.preventDefault();
        }}
        onPointerDownOutside={(event) => event.preventDefault()}
      >
        <SetupHeader heading={heading} position={position} />
        <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6" ref={body}>
          {recovery}
          <SetupStageContent
            assistant={assistant}
            busy={busy}
            go={go}
            onApplyCv={(next) => {
              onChange(next);
              setCvApplied(true);
            }}
            onChange={onChange}
            onProfession={onProfession}
            position={position}
            preview={preview}
            profession={profession}
            profile={profile}
          />
        </div>
        <SetupActions
          busy={busy}
          cvApplied={cvApplied}
          error={error}
          go={go}
          onSave={onSave}
          position={position}
          ready={ready}
          stale={stale}
        />
      </DialogPanel>
    </Dialog>
  );
}
