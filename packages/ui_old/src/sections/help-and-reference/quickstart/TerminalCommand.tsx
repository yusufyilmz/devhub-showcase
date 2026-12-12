"use client";

import { useState } from "react";

import { Button } from "../../../actions/button";
import { CodeBlock } from "../../../display/code";
import type { SectionProps } from "../../types";

export function TerminalCommand({
  command,
  language,
  stepTitle,
  showCopy = true,
}: {
  command: string;
  language?: SectionProps["language"];
  stepTitle: string;
  showCopy?: boolean;
}) {
  const [copyStatus, setCopyStatus] = useState<"copied" | "failed" | null>(null);
  const labels =
    language === "tr"
      ? {
          copied: "Kopyalandı",
          copy: "Kopyala",
          copyCommand: "Komutu kopyala",
          failed: "Kopyalanamadı",
        }
      : { copied: "Copied", copy: "Copy", copyCommand: "Copy command", failed: "Could not copy" };

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-s rounded-lg border border-border/70 bg-muted px-md py-xs">
      <span aria-hidden="true" className="font-mono text-sm text-primary">
        $
      </span>
      <CodeBlock className="m-0 bg-transparent p-0 text-foreground">
        <code>{command}</code>
      </CodeBlock>
      {showCopy && (
        <Button
          aria-label={`${labels.copyCommand}: ${stepTitle}`}
          onClick={copyCommand}
          size="sm"
          type="button"
          variant="ghost"
        >
          {labels.copy}
        </Button>
      )}
      <span
        aria-live="polite"
        className={copyStatus ? "col-span-full ps-lg text-xs text-muted-foreground" : "sr-only"}
      >
        {copyStatus ? labels[copyStatus] : ""}
      </span>
    </div>
  );
}
