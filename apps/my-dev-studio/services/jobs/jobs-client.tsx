"use client";

import { useRef, useState } from "react";

import { JobsDashboard } from "@shared/assistant/portfolio";
import { NotificationClient } from "@shared/notifications/client";

import type { submitJobCommand } from "./job-command";
import type { submitJobResearch } from "./job-research";
import { needsJobRequestSignal } from "./request-signal";

type Data = React.ComponentProps<typeof JobsDashboard>["data"];
const endpoint = "/api/jobs";

function jobError(body: { error?: string; fields?: unknown }) {
  const fields = Array.isArray(body.fields)
    ? body.fields
        .flatMap((field: { message?: unknown; path?: unknown }) =>
          typeof field?.path === "string" && typeof field.message === "string"
            ? [`${field.path}: ${field.message}`]
            : [],
        )
        .join(" ")
    : "";
  return new Error(fields || body.error || "Job Hunter is unavailable.");
}

async function read(response: Response) {
  const body = await response.json();
  if (!response.ok) throw jobError(body);
  return body;
}

export function JobsClient({
  changeAction,
  importAction,
  importEnabled = true,
  initial,
  initialTab,
  readAction,
  statuses,
}: {
  changeAction: (command: string) => ReturnType<typeof submitJobCommand>;
  importAction: (report: string, preview: boolean) => ReturnType<typeof submitJobResearch>;
  importEnabled?: boolean;
  initial: Data;
  initialTab: React.ComponentProps<typeof JobsDashboard>["initialTab"];
  readAction: () => Promise<Data | { error: string; fields?: unknown }>;
  statuses: readonly string[];
}) {
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [importJson, setImportJson] = useState("");
  const [importPreview, setImportPreview] = useState<{
    duplicates: number;
    jobs: {
      company: string;
      duplicate: boolean;
      salaryKnown: boolean;
      title: string;
      url: string;
    }[];
    summary: string;
  } | null>(null);
  const lock = useRef(false);
  const worker = useRef(
    new NotificationClient({
      applicationServerKey: initial.pushPublicKey ?? undefined,
      scope: "/jobs-push/",
      workerUrl: "/jobs-push/worker.js",
    }),
  );

  async function change(command: object) {
    const body = JSON.stringify(command);
    if (needsJobRequestSignal(command)) {
      return read(
        await fetch(endpoint, {
          body,
          headers: { "Content-Type": "application/json" },
          method: "POST",
        }),
      );
    }
    const result = await changeAction(body);
    if ("error" in result) throw jobError(result);
    return result;
  }

  async function reload() {
    const result = await readAction();
    if ("error" in result) throw jobError(result);
    return result;
  }

  async function action(task: () => Promise<string>, refresh = true) {
    if (lock.current) return false;
    lock.current = true;
    setBusy(true);
    setFeedback("");
    try {
      const message = await task();
      if (refresh) setData(await reload());
      setFeedback(message);
      return true;
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Job Hunter is unavailable.");
      return false;
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  const history = data.importReports ?? [];
  return (
    <>
      {importEnabled ? (
        <details className="mb-4 rounded-lg border p-4">
          <summary className="cursor-pointer font-medium">Import ChatGPT research report</summary>
          <div className="mt-3 space-y-3">
            <p className="text-sm text-muted-foreground">
              Paste a structured JSON report from your ChatGPT job search. Listings are unverified
              research and will appear for review in Discover; no applications are submitted. Do not
              paste private recruiter emails or personal data.
            </p>
            <label className="block text-sm font-medium" htmlFor="chatgpt-job-import">
              ChatGPT report JSON
            </label>
            <textarea
              className="min-h-36 w-full rounded-md border bg-background p-3 font-mono text-sm"
              id="chatgpt-job-import"
              maxLength={20_000}
              onChange={(event) => {
                setImportJson(event.target.value);
                setImportPreview(null);
              }}
              placeholder='{"schemaVersion":1,"report":{...},"jobs":[]}'
              value={importJson}
            />
            <button
              className="rounded-md border px-4 py-2 text-sm font-medium disabled:opacity-50"
              disabled={busy || !importJson.trim()}
              onClick={() => {
                action(async () => {
                  let payload: unknown;
                  try {
                    payload = JSON.parse(importJson);
                  } catch {
                    throw new Error("Please enter valid JSON.");
                  }
                  const result = await importAction(JSON.stringify(payload), !importPreview);
                  if ("error" in result) throw jobError(result);
                  if (!importPreview) {
                    setImportPreview(result);
                    return `Preview ready: ${result.jobs.length} jobs, ${result.duplicates} duplicates.`;
                  }
                  setImportJson("");
                  setImportPreview(null);
                  return `Imported ${result.imported} jobs, skipped ${result.duplicates} duplicates. Review in Discover.`;
                }, Boolean(importPreview));
              }}
              type="button"
            >
              {busy ? "Processing..." : importPreview ? "Confirm import" : "Preview report"}
            </button>
            {importPreview && (
              <div aria-live="polite" className="space-y-2">
                <p className="text-sm">{importPreview.summary}</p>
                <p className="text-sm">Review these unverified candidates before confirming:</p>
                <ul className="list-inside list-disc text-sm">
                  {importPreview.jobs.map((job) => (
                    <li key={job.url}>
                      ChatGPT research · unverified. {job.company}: {job.title}
                      {job.duplicate ? " (already imported)" : " (new)"}
                      {job.salaryKnown ? " Salary reported, unverified." : " Salary unknown."}{" "}
                      <a href={job.url} rel="noopener noreferrer" target="_blank">
                        Original listing
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground">
                  Confirm imports without sending applications or notifications.
                </p>
              </div>
            )}
            {history.length > 0 ? (
              <div>
                <p className="text-sm font-medium">Import history</p>
                <ul className="list-inside list-disc text-sm">
                  {history.map((report) => (
                    <li key={report.id}>
                      {report.automation_title} · {new Date(report.created_at).toLocaleString()} ·{" "}
                      {report.new_count} new, {report.duplicate_count} already imported
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </details>
      ) : null}
      <JobsDashboard
        baseCvUrl={`${endpoint}/cv`}
        busy={busy}
        cvUrl={(id) => `${endpoint}/cv?job=${encodeURIComponent(id)}`}
        data={data}
        feedback={feedback}
        initialTab={initialTab}
        push={
          data.pushPublicKey
            ? (enabled) => {
                action(async () => {
                  if (enabled) {
                    const subscription = await worker.current.enablePush();
                    await change({ action: "subscribe", subscription });
                    return "Browser alerts enabled on this device.";
                  }
                  const subscription = await worker.current.subscription();
                  if (subscription)
                    await change({ action: "unsubscribe", endpoint: subscription.endpoint });
                  await worker.current.disablePush();
                  return "Browser alerts disabled on this device.";
                });
              }
            : null
        }
        run={(command) =>
          action(async () => {
            if ("action" in command && command.action === "refresh")
              return "Checked for new alerts.";
            const result = await change(command);
            if (typeof result.url === "string") window.location.assign(result.url);
            return "action" in command && command.action === "draft"
              ? "Draft prepared. Review it in Applications."
              : "Saved.";
          })
        }
        statuses={statuses}
      />
    </>
  );
}
