import type { ReactNode } from "react";

import { Card } from "../../../cards";
import type { SectionProps } from "../../types";
import { TerminalCommand } from "./TerminalCommand";

type TerminalStepProps = {
  title: string;
  detail: ReactNode;
  number: string | number;
  command?: string;
  showCopy?: boolean;
  language?: SectionProps["language"];
};
export function TerminalStep({
  title,
  detail,
  number,
  command,
  showCopy = true,
  language,
}: TerminalStepProps) {
  return (
    <Card
      asChild
      className="grid min-w-0 content-start gap-md p-lg"
      interaction="static"
      layout="plain"
      surface="portfolio"
    >
      <li>
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-full bg-primary font-mono text-lg font-semibold text-primary-foreground"
        >
          {number}
        </span>
        <div className="grid min-w-0 gap-xs leading-relaxed wrap-anywhere [&_a]:underline">
          <h3 className="text-[1.25rem] leading-tight font-semibold tracking-tight @min-[40rem]/quickstart:text-[1.625rem]">
            {title}
          </h3>
          <div className="grid gap-s text-muted-foreground">{detail}</div>
        </div>
        {command && (
          <TerminalCommand
            command={command}
            key={command}
            language={language}
            showCopy={showCopy}
            stepTitle={title}
          />
        )}
      </li>
    </Card>
  );
}
