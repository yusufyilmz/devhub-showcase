import type { PageForgeSection } from "@internal/types";

import type { PageForgeAssistantProposal } from "../../pages/assistant-contract";

function Copy({ section }: { section: PageForgeSection }) {
  return (
    <div className="grid gap-xs whitespace-pre-wrap wrap-break-word">
      {section.heading && <p className="font-medium">{section.heading}</p>}
      <p>{section.kind === "cta" ? section.label : section.body}</p>
    </div>
  );
}

export function ProposalPreview({ proposal }: { proposal: PageForgeAssistantProposal }) {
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
