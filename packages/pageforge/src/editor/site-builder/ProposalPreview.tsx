import type { PageForgeSection } from "@internal/types";
import { AssistantProposal } from "@mystudio/ui/assistant-proposal";

import type { PageForgeAssistantProposal } from "../../document/pages/assistant-contract";

function Copy({ section }: { section: PageForgeSection }) {
  return (
    <span className="grid gap-xs whitespace-pre-wrap wrap-break-word">
      {section.heading && <span className="font-medium">{section.heading}</span>}
      <span>{section.kind === "cta" ? section.label : section.body}</span>
    </span>
  );
}

export function ProposalPreview({ proposal }: { proposal: PageForgeAssistantProposal }) {
  const review = {
    className: "bg-transparent p-0 shadow-none inset-ring-0 sm:p-0",
    facts: [...new Set(proposal.missingFacts)],
    status: null,
    summary: proposal.summary,
  };

  if (proposal.kind === "section") {
    return (
      <AssistantProposal
        {...review}
        currentCopy={<Copy section={proposal.before} />}
        currentLabel="Current copy"
        suggestedCopy={<Copy section={proposal.section} />}
        suggestedLabel="Proposed copy"
        title="Review the section change"
      />
    );
  }

  const { pages, settings } = proposal.draft;
  return (
    <AssistantProposal
      {...review}
      layout="review-content"
      reviewContent={
        <div className="grid gap-sm">
          <p>{pages.length} pages</p>
          {pages.map((page) => (
            <details
              className="grid gap-sm rounded-md border border-border p-md"
              key={page.id}
              open={page.id === settings.homePageId}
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
      }
      title={settings.title}
    />
  );
}
