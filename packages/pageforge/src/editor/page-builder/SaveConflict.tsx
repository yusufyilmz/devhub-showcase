"use client";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Dialog, DialogContent } from "@mystudio/ui/dialog";

import { sectionName } from "../../document/pages/editor";
import type { usePageRecovery } from "./usePageRecovery";

export type SavedDesign = { page: PageForgePageDraft; revision: number };

// Include hidden settings, content and destinations, even when both previews look alike.
function fields(page: PageForgePageDraft) {
  const values = new Map<string, string>();
  function collect(value: unknown, path: string) {
    if (value === undefined) return;
    if (Array.isArray(value)) {
      value.forEach((entry, index) => collect(entry, `${path} ${index + 1}`));
    } else if (value !== null && typeof value === "object") {
      for (const [key, entry] of Object.entries(value)) {
        if (key === "schemaVersion" || key === "id") continue;
        const label = key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);
        collect(entry, key === "document" ? path : [path, label].filter(Boolean).join(" › "));
      }
    } else values.set(path, String(value));
  }
  collect(page, "");
  return values;
}

type Props = {
  mine: PageForgePageDraft;
  saved?: SavedDesign;
  recovery?: { stale: boolean; section: boolean };
  resolve: (choice: "load" | "keep" | "dismiss") => void;
};

export function SaveConflict({ mine, saved, recovery, resolve }: Props) {
  const text = useMessages().studio.sectionTools;
  if (!saved) return null;
  const reviewTitle = recovery?.stale ? text.recoveryStale : text.recoveryReview;
  const current = fields(mine);
  const latest = fields(saved.page);
  const differences = Array.from(new Set([...current.keys(), ...latest.keys()])).filter(
    (key) => key !== "title" && current.get(key) !== latest.get(key),
  );
  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) resolve("dismiss");
      }}
      open
    >
      <DialogContent
        actions={
          <>
            <Button onClick={() => resolve("load")} variant="outline">
              {recovery ? text.recoveryDiscard : text.load}
            </Button>
            <Button onClick={() => resolve("keep")}>
              {recovery ? text.recoveryResume : text.keep}
            </Button>
          </>
        }
        bodyClassName="grid gap-md wrap-anywhere"
        description={recovery ? text.recoveryHelp : text.compareHelp}
        size="lg"
        title={recovery ? reviewTitle : text.compare}
      >
        {recovery?.section && <p>{text.recoverySection}</p>}
        <div className="grid grid-cols-2 gap-sm">
          <div>
            <h3 className="font-semibold">{text.mine}</h3>
            <p>{mine.document.title}</p>
            <p className="text-muted-foreground">{mine.sections.map(sectionName).join(" · ")}</p>
          </div>
          <div>
            <h3 className="font-semibold">
              {text.other} · {saved.revision}
            </h3>
            <p>{saved.page.document.title}</p>
            <p className="text-muted-foreground">
              {saved.page.sections.map(sectionName).join(" · ")}
            </p>
          </div>
        </div>
        <dl className="grid gap-sm">
          {differences.map((path) => (
            <div className="grid grid-cols-2 gap-sm border-t border-border pt-sm" key={path}>
              <dt className="col-span-2 text-muted-foreground first-letter:uppercase">{path}</dt>
              <dd className="whitespace-pre-wrap">
                <span className="sr-only">{text.mine} </span>
                {current.get(path) ?? "—"}
              </dd>
              <dd className="whitespace-pre-wrap">
                <span className="sr-only">{text.other} </span>
                {latest.get(path) ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  );
}

export function RecoveryReview({
  recovery,
  saved,
  resolve,
}: {
  recovery: ReturnType<typeof usePageRecovery>;
  saved: SavedDesign;
  resolve: Props["resolve"];
}) {
  const t = useMessages().studio.sectionTools;
  const { candidate } = recovery;
  if (recovery.failed) return <p role="alert">{t.recoveryFailed}</p>;
  if (!candidate) return null;
  if (!recovery.review) {
    return (
      <p role="status">
        <Button onClick={() => recovery.setReview(true)}>{t.recoveryReview}</Button>
      </p>
    );
  }
  return (
    <SaveConflict
      mine={candidate.pending ?? candidate.page}
      recovery={{ section: !!candidate.sectionId, stale: !!recovery.stale }}
      resolve={resolve}
      saved={saved}
    />
  );
}
