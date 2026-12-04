"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useRef, useState } from "react";

import type { PageForgeSection } from "@shared/lib/schemas/pageforge";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { StudioButton } from "@shared/ui/studio-button";
import { Textarea } from "@shared/ui/textarea";

import type {
  PageForgeAssistantProposal,
  PageForgeAssistantTarget,
} from "@/services/pageforge/assistant-contract";
import { pageForgeAssistantPath, pagePath, sitesPath } from "@/services/pageforge/builder-paths";

type Review = { proposal: PageForgeAssistantProposal; ticket: string };
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

async function send<T>(body: object, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api${pageForgeAssistantPath}`, {
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
    method: "POST",
    signal,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? "The request failed.");
  return result as T;
}

function Copy({ section }: { section: PageForgeSection }) {
  return (
    <div className="grid gap-xs whitespace-pre-wrap wrap-break-word">
      {section.heading && <p className="font-medium">{section.heading}</p>}
      <p>{section.kind === "cta" ? section.label : section.body}</p>
    </div>
  );
}

function ProposalPreview({ proposal }: { proposal: PageForgeAssistantProposal }) {
  return (
    <>
      <h2 className="text-xl font-semibold">
        {proposal.kind === "site" ? proposal.draft.settings.title : "Review the section change"}
      </h2>
      <p>{proposal.summary}</p>
      {proposal.missingFacts.length > 0 && (
        <div>
          <h3 className="font-semibold">Facts to confirm</h3>
          <ul className="list-inside list-disc">
            {proposal.missingFacts.map((fact, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: Model-provided facts can repeat.
              <li key={index}>{fact}</li>
            ))}
          </ul>
        </div>
      )}
      {proposal.kind === "site" ? (
        <div className="grid gap-sm">
          <p>{proposal.draft.pages.length} pages</p>
          {proposal.draft.pages.map((page) => (
            <details
              className="grid gap-sm rounded-md border border-border p-md"
              key={page.id}
              open={page.id === proposal.draft.settings.homePageId}
            >
              <summary className="cursor-pointer font-medium">
                {page.document.title} · {page.slug}
              </summary>
              {page.sections.map(({ document, id }) => (
                <Copy key={id} section={document} />
              ))}
            </details>
          ))}
        </div>
      ) : (
        <div className="grid gap-md sm:grid-cols-2">
          <div>
            <h3 className="font-semibold">Current copy</h3>
            <Copy section={proposal.before} />
          </div>
          <div>
            <h3 className="font-semibold">Proposed copy</h3>
            <Copy section={proposal.section} />
          </div>
        </div>
      )}
    </>
  );
}

export function AssistantView({
  applyAction,
  enabled,
  target,
}: {
  applyAction: (
    ticket: string,
    handle?: FormDataEntryValue,
  ) => Promise<{ href: string } | { error: string }>;
  enabled: boolean;
  target?: PageForgeAssistantTarget;
}) {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [review, setReview] = useState<Review>();
  const [pending, setPending] = useState<"propose" | "apply">();
  const [message, setMessage] = useState("");
  const request = useRef<AbortController | null>(null);

  async function propose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setPending("propose");
    setMessage("");
    try {
      const response = await send<Review>(
        { action: "propose", prompt, requestId: crypto.randomUUID(), target },
        controller.signal,
      );
      if (!controller.signal.aborted) setReview(response);
    } catch (error) {
      setMessage(
        controller.signal.aborted
          ? "Request canceled."
          : error instanceof Error
            ? error.message
            : "The request failed.",
      );
    } finally {
      request.current = null;
      setPending(undefined);
    }
  }

  async function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!review) return;
    setPending("apply");
    setMessage("");
    const handle = new FormData(event.currentTarget).get("handle") ?? undefined;
    try {
      const result = await applyAction(review.ticket, handle);
      if ("error" in result) {
        setMessage(result.error);
        setPending(undefined);
        return;
      }
      router.push(result.href);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The proposal could not be applied.");
      setPending(undefined);
    }
  }

  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div>
        <StudioButton
          href={target ? pagePath(target.siteId, target.pageId) : sitesPath}
          variant="link"
        >
          {target ? "Back to page editor" : "All sites"}
        </StudioButton>
        <h1 className="text-3xl font-semibold">
          {target ? "Revise a section" : "Generate a site draft"}
        </h1>
      </div>
      {!enabled && <p>The PageForge assistant is unavailable in this environment.</p>}
      {message && <p role="status">{message}</p>}
      {enabled && (
        <>
          <form className={panel} onSubmit={propose}>
            <Label className="grid gap-xs">
              {target ? "Requested change" : "Site brief"}
              <Textarea
                disabled={!!pending}
                maxLength={4000}
                onChange={(event) => setPrompt(event.target.value)}
                required
                rows={5}
                value={prompt}
              />
            </Label>
            <div className="flex flex-wrap gap-sm">
              <Button disabled={!!pending || !prompt.trim()} type="submit">
                {review ? "Generate revised proposal" : "Generate proposal"}
              </Button>
              {pending === "propose" && (
                <Button onClick={() => request.current?.abort()} type="button" variant="outline">
                  Cancel request
                </Button>
              )}
            </div>
          </form>
          {review && (
            <section aria-label="Proposal review" className={panel}>
              <ProposalPreview proposal={review.proposal} />
              <form className="grid max-w-md gap-md" onSubmit={apply}>
                {review.proposal.kind === "site" && (
                  <Label className="grid gap-xs">
                    Site handle
                    <Input
                      maxLength={50}
                      minLength={3}
                      name="handle"
                      pattern="[a-z0-9]+(-[a-z0-9]+)*"
                      required
                    />
                  </Label>
                )}
                <p>Apply to the private draft. Publication is a separate step.</p>
                <div className="flex flex-wrap gap-sm">
                  <Button disabled={!!pending} type="submit">
                    Apply reviewed proposal
                  </Button>
                  <Button
                    disabled={!!pending}
                    onClick={() => setReview(undefined)}
                    type="button"
                    variant="outline"
                  >
                    Dismiss proposal
                  </Button>
                </div>
              </form>
            </section>
          )}
        </>
      )}
    </main>
  );
}
