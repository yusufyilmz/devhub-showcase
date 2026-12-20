import { type ReactNode, useId } from "react";

import { PortfolioSection as Section } from "../../sections/core/PortfolioSection";
import { cn } from "../../styles/cn";
import { LanguageItem } from "./LanguageItem";

export type LanguagesProps = {
  id?: string;
  className?: string;
  title: string;
  direction?: "row" | "column";
  languages: readonly { id: string; language: string; proficiency?: ReactNode }[];
};

export function Languages({ className, direction, id, languages, title }: LanguagesProps) {
  const generatedId = useId();
  return (
    <Section
      className={cn("@container", className)}
      eyebrow=""
      sectionId={id ?? generatedId}
      title={title}
    >
      <ul
        className={cn(
          "m-0 grid min-w-0 list-none gap-md p-0",
          direction !== "column" && "@min-[36rem]:grid-cols-2 @min-[60rem]:grid-cols-3",
        )}
        data-direction={direction}
      >
        {languages.map((item) => (
          <li className="min-w-0" key={item.id}>
            <LanguageItem language={item.language} level={item.proficiency} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
