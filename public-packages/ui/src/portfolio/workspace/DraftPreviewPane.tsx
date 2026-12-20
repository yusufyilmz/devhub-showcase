"use client";
import { useState } from "react";

import { Button } from "../../actions/button";
import type { DraftPreviewPaneProps } from "./types";

export function DraftPreviewPane({ cv, downloadHref, children }: DraftPreviewPaneProps) {
  const [output, setOutput] = useState<"website" | "cv">("website");
  return (
    <>
      <div className="editor-preview-heading [display:flex] [gap:12px] [align-items:center] [justify-content:space-between] [margin-bottom:16px] [&_h2]:[font-size:18px] [font-weight:600] [&_p]:[font-size:11px] [color:var(--muted-foreground)]">
        <h2>Draft preview</h2>
        <p>Private · not published</p>
      </div>
      <fieldset
        aria-label="Preview output"
        className="editor-preview-outputs [display:flex] [gap:8px] [margin-bottom:16px] [&_[aria-pressed='true']]:[color:var(--primary)]"
      >
        <Button
          aria-pressed={output === "website"}
          onClick={() => setOutput("website")}
          type="button"
          variant="outline"
        >
          Website
        </Button>
        <Button
          aria-pressed={output === "cv"}
          onClick={() => setOutput("cv")}
          type="button"
          variant="outline"
        >
          CV
        </Button>
      </fieldset>
      <div hidden={output !== "website"}>{children}</div>
      {output === "cv" && (
        <>
          <p className="editor-preview-note [margin-bottom:16px] [font-size:12px] [line-height:1.6] [color:var(--muted-foreground)]">
            CV content preview, including unsaved edits.
            {downloadHref !== undefined &&
              " Download the saved PDF to check pagination and your selected PDF layout."}
          </p>
          {cv}
          {downloadHref !== undefined && (
            <Button href={downloadHref} variant="outline">
              Download saved PDF
            </Button>
          )}
        </>
      )}
    </>
  );
}
