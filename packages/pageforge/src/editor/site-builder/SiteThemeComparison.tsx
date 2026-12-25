"use client";

import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeSectionTheme as Theme } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@mystudio/ui/dialog";
import { Check } from "@mystudio/ui/icons";
import { PreviewToolbar } from "@mystudio/ui/preview-toolbar";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

import { resetThemeSetting } from "../../renderer/theme";
import { usePreviewControls } from "../shared/usePreviewControls";

const styles = [
  ["amarena", "Amarena", "Instrument Serif"],
  ["riviera", "Riviera", "Bricolage Grotesque"],
  ["canopy", "Canopy", "Fraunces"],
  ["kiln", "Kiln", "Geist Black"],
] as const;
type Style = (typeof styles)[number][0];
type Appearance = Omit<Theme, "mode">;
export type SaveSiteTheme = (
  expected: Appearance,
  proposed: Appearance,
) => Promise<"failed" | "stale" | "saved">;
type Props = {
  initial: Theme;
  theme: Theme;
  write: (theme: Theme) => void;
  save: SaveSiteTheme;
};

export function SiteThemeComparison(props: Props) {
  const text = useMessages().studio.siteThemes;
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <Dialog
      onOpenChange={(next) => {
        if (busy) return;
        setOpen(next);
        setSaved(false);
      }}
      open={open}
    >
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          {text.compare}
        </Button>
      </DialogTrigger>
      {saved && <p role="status">{text.saved}</p>}
      {open && (
        <ThemeReview
          {...props}
          busy={busy}
          close={(success) => {
            setOpen(false);
            setSaved(success);
          }}
          setBusy={setBusy}
        />
      )}
    </Dialog>
  );
}

function ThemeReview({
  initial,
  theme,
  save,
  write,
  busy,
  setBusy,
  close,
}: Props & {
  busy: boolean;
  setBusy: (busy: boolean) => void;
  close: (success: boolean) => void;
}) {
  const text = useMessages().studio.siteThemes;
  const [choice, choose] = useState<Style>(
    () => styles.find(([id]) => id === theme.theme)?.[0] ?? "amarena",
  );
  const [failure, setFailure] = useState<"failed" | "stale">();
  const { toolbar } = usePreviewControls(theme.mode);
  const { device, appearance } = toolbar;
  // Inspection mode and device never become authored preferences.
  const proposal = { ...resetThemeSetting(theme, "portfolio-theme"), theme: choice };
  async function apply() {
    if (busy) return;
    setBusy(true);
    setFailure(undefined);
    try {
      const result = await save(
        resetThemeSetting(initial, "mode"),
        resetThemeSetting(proposal, "mode"),
      );
      if (result !== "saved") return setFailure(result);
      write(proposal);
      close(true);
    } catch {
      setFailure("failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <DialogContent
      actions={
        <>
          <Button disabled={busy} onClick={() => close(false)} type="button" variant="outline">
            {text.cancel}
          </Button>
          <Button loading={busy} onClick={apply} type="button">
            {text.apply}
          </Button>
        </>
      }
      bodyClassName="grid gap-md overflow-auto"
      className="sm:max-w-5xl"
      description={text.help}
      showCloseButton={!busy}
      size="lg"
      title={text.title}
    >
      <PreviewToolbar {...toolbar} onZoomChange={undefined} zoom={undefined} />
      <div className="grid min-w-0 items-start gap-md md:grid-cols-[14rem_minmax(0,1fr)]">
        <fieldset className="grid min-w-0 grid-cols-2 gap-sm" disabled={busy}>
          <legend className="mb-sm font-semibold">{text.choose}</legend>
          {styles.map(([id, label, face]) => (
            <Button
              aria-label={label}
              aria-pressed={choice === id}
              className="relative h-auto min-h-20 flex-col gap-xs p-sm aria-pressed:border-primary"
              key={id}
              onClick={() => choose(id)}
              title={face}
              type="button"
              variant="outline"
            >
              <ThemeScopeProvider
                aria-hidden
                className="grid size-9 place-items-center rounded-lg border border-border text-lg"
                isolated
                mode={appearance}
                theme={id}
              >
                <span className="font-(family-name:--site-display-family) [font-style:var(--site-display-style)] [font-weight:var(--site-display-weight)]">
                  Aa
                </span>
              </ThemeScopeProvider>
              {label}
              {choice === id && (
                <Check aria-hidden className="absolute top-xs right-xs text-primary" />
              )}
            </Button>
          ))}
        </fieldset>
        <ThemeScopeProvider
          aria-label={text.sample}
          className="@container mx-auto w-full min-w-0 rounded-lg p-md data-[device=phone]:max-w-[22rem]"
          data-device={device}
          isolated
          mode={appearance}
          role="group"
          theme={choice}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-xs border-b border-border pb-sm text-xs">
            <strong className="font-(family-name:--site-display-family) text-xl [font-style:var(--site-display-style)] [font-weight:var(--site-display-weight)]">
              Forma.
            </strong>
            <span>{text.menu}</span>
          </div>
          <div className="grid items-center gap-md py-md @md:grid-cols-2">
            <div className="grid min-w-0 gap-md">
              <small className="font-mono tracking-widest uppercase">{text.category}</small>
              <h2
                className="text-[clamp(2.5rem,11cqw,5rem)] leading-none tracking-tight data-[style=kiln]:uppercase"
                data-style={choice}
              >
                Luna
              </h2>
              <p className="text-sm text-muted-foreground">{text.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-xs">
                <strong>€180</strong>
                <span
                  className="rounded-md bg-primary px-md py-sm text-xs text-primary-foreground data-[style=riviera]:rounded-full"
                  data-style={choice}
                >
                  {text.bag} ↗
                </span>
              </div>
            </div>
            <div
              aria-label={text.lamp}
              className="aspect-4/3 w-full rounded-2xl bg-[url('/artwork/catalog/lamp.svg')] bg-cover bg-center"
              role="img"
            />
          </div>
          <div className="flex flex-wrap justify-between gap-sm border-t border-border pt-sm text-xs">
            <span>{text.finish}</span>
            <span>{text.material}</span>
            <span>30 × 42 cm</span>
          </div>
        </ThemeScopeProvider>
      </div>
      {failure && <p role="alert">{text[failure]}</p>}
    </DialogContent>
  );
}
