"use client";
import { type ComponentProps, useCallback, useMemo, useState } from "react";

import {
  PublicationControls,
  type PublicationScheduleRecord,
} from "@internal/pageforge/portfolio/publication";
import { isPlaceholderUsername, usernameSchema } from "@internal/types";
import { Button } from "@mystudio/ui/button";

import type { publicationActions } from "@/actions/publication/actions";

type Props = Pick<
  ComponentProps<typeof PublicationControls>,
  "profile" | "revision" | "dirty" | "disabled" | "onChanged"
> & {
  actions: typeof publicationActions;
  canSchedule: boolean;
  id: string;
  lang: "en" | "tr";
  publicOrigin: string;
  username: string;
};

export function ProfilePublication({
  actions,
  canSchedule,
  id,
  lang,
  publicOrigin,
  username,
  ...props
}: Props) {
  const tr = lang === "tr";
  const [copied, setCopied] = useState("");
  const handle = usernameSchema.safeParse(username);
  const url =
    handle.success && !isPlaceholderUsername(handle.data) ? `${publicOrigin}/${handle.data}` : "";
  const [pending, setPending] = useState<PublicationScheduleRecord | "error">();
  const [cancelling, setCancelling] = useState(false);
  const scheduling = useMemo(() => {
    async function run(input: unknown) {
      const result = await actions.changeSchedule(id, input);
      if (!result.ok) throw new Error(result.error);
    }
    return {
      cancel: (scheduleId: string) => run({ kind: "cancel", scheduleId }),
      create: (runAt: string, timezone: string, revision: number) =>
        run({ kind: "create", revision, runAt, timezone }),
      load: async () => {
        const result = await actions.loadSchedule(id);
        if (!result.ok) throw new Error(result.error);
        return result.result;
      },
    };
  }, [actions, id]);

  const load = useCallback(async () => {
    const result = await actions.load(id);
    if (!result.ok) throw new Error(result.error);
    if (!canSchedule) {
      // Existing jobs still belong to Studio even if this host cannot create new ones.
      try {
        const jobs = await scheduling.load();
        setPending(jobs.find((job) => job.state === "pending"));
      } catch {
        setPending("error");
      }
    }
    return result;
  }, [actions, canSchedule, id, scheduling]);

  async function cancelPending(scheduleId: string) {
    setCancelling(true);
    try {
      await scheduling.cancel(scheduleId);
      setPending(undefined);
    } catch {
      setPending("error");
    } finally {
      setCancelling(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
    } catch {
      setCopied("manual");
    }
  }

  return (
    <div className="grid min-w-0 gap-sm">
      {url && (
        <div className="flex flex-wrap items-center justify-between gap-sm rounded-xl border border-border bg-card p-md">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">
              {tr ? "Yayın sonrası bağlantı" : "Address after publishing"}
            </p>
            <p className="select-all break-all font-medium">{url}</p>
          </div>
          <Button onClick={copy} size="sm" type="button" variant="outline">
            {tr ? "Bağlantıyı kopyala" : "Copy link"}
          </Button>
          <span className="text-sm text-muted-foreground" role="status">
            {copied === url && (tr ? "Kopyalandı" : "Link copied")}
            {copied === "manual" &&
              (tr ? "Bağlantıyı seçip kopyalayın." : "Select the address and copy it manually.")}
          </span>
        </div>
      )}
      <PublicationControls
        {...props}
        change={async (publish, revision, password) => {
          const result = await actions.change(id, {
            publish,
            revision,
            ...(password ? { password } : {}),
          });
          if (!result.ok) throw new Error(result.error);
        }}
        confirmWithdrawal={() =>
          window.confirm(
            tr
              ? "Web sitesi ve CV yayından kaldırılsın mı? Özel taslağınız korunacak. Önceden indirilen kopyalar geri alınamaz."
              : "Withdraw the public website and CV? Your private draft will remain. Previously downloaded copies cannot be recalled.",
          )
        }
        disabled={props.disabled || !url}
        key={props.revision}
        load={load}
        publicOrigin={publicOrigin}
        scheduling={canSchedule ? scheduling : undefined}
      />
      {!canSchedule && (
        <div className="grid gap-xs text-sm text-muted-foreground">
          <p>
            {tr
              ? "Yeni yayınlar zamanlanamıyor. Kaydedilen sürümü şimdi yayınlayabilirsiniz."
              : "New schedules are unavailable. You can still publish the saved revision now."}
          </p>
          {pending === "error" && (
            <p role="alert">
              {tr
                ? "Bekleyen yayınları kontrol etmek için yayın durumunu yenileyin."
                : "Refresh publication status to check pending schedules."}
            </p>
          )}
          {pending && pending !== "error" && (
            <div className="flex flex-wrap items-center gap-sm">
              <span>
                {tr ? "Planlanan sürüm" : "Scheduled revision"} {pending.revision} ·{" "}
                {new Date(pending.run_at).toISOString()}
              </span>
              <Button
                disabled={props.disabled || cancelling}
                onClick={() => cancelPending(pending.id)}
                type="button"
                variant="outline"
              >
                {tr ? "Planlanmış yayını iptal et" : "Cancel scheduled publication"}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
