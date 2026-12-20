import type { DisclosureItemPresentation } from "./DisclosureItem";

export function disclosureFrame(presentation: DisclosureItemPresentation) {
  switch (presentation) {
    case "chapter":
      return "group/chapter @container text-foreground transition-colors hover:rounded-xl hover:bg-muted has-focus-visible:rounded-xl has-focus-visible:outline-2 has-focus-visible:outline-primary";
    case "numbered":
      return "@container rounded-2xl border border-border bg-card text-card-foreground shadow-md transition-colors motion-duration-fast hover:border-primary data-[state=open]:border-2 data-[state=open]:border-primary has-focus-visible:outline-2 has-focus-visible:outline-primary";
    case "standalone":
      return "rounded-lg border border-border bg-card px-3 text-card-foreground";
    default:
      return "rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-primary";
  }
}
// Align the open chapter copy with its title, independently of the chevron.
export const chapter = {
  answer:
    "pt-1.5 pe-[calc(1.25rem+var(--spacing-sm))] text-body leading-[1.47] text-muted-foreground @sm:pe-11 @sm:text-[length:calc(1.0625rem*var(--text-scale))] @sm:leading-[1.53]",
  indent: "ps-[calc(2.625rem+var(--spacing-sm))] @sm:ps-[5.375rem]",
  indicator: "size-5 text-primary @sm:size-6",
  number:
    "w-[2.625rem] shrink-0 text-sm leading-5 text-primary @sm:w-[4.125rem] @sm:text-lg @sm:leading-6 @sm:tracking-[-0.04em]",
  row: "relative px-sm py-md @sm:py-[calc(var(--spacing-md)+0.375rem)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border group-data-[state=open]/chapter:before:h-[3px] group-data-[state=open]/chapter:before:bg-primary group-has-focus-visible/chapter:before:hidden",
  trigger:
    "items-start gap-sm text-xl leading-[1.3] font-semibold tracking-[-0.015em] shadow-none! @sm:gap-5 @sm:text-[length:calc(1.625rem*var(--text-scale))] @sm:leading-[1.27] @sm:tracking-tight",
};

export const numberedQuestion =
  "numbered-question gap-sm @sm:gap-lg text-base leading-6 font-normal";
export const numberedAnswer = "text-base leading-6 text-muted-foreground @sm:ps-(--spacing-xl)";
export function disclosureTitle(presentation: DisclosureItemPresentation) {
  if (presentation === "editorial") return "text-lg font-semibold tracking-tight";
  return undefined;
}

const numbered = {
  answer: `pt-md ${numberedAnswer}`,
  number: "shrink-0 font-mono text-xs leading-[17px] font-medium text-primary",
  row: "p-md @sm:p-xl",
  trigger: numberedQuestion,
};

export function disclosureStyles(presentation: DisclosureItemPresentation): {
  row?: string;
  trigger: string;
  number?: string;
  indicator?: string;
  answer: string;
  indent?: string;
} {
  if (presentation === "chapter") return chapter;
  if (presentation === "numbered") return numbered;
  return {
    answer: "pb-md text-foreground",
    trigger:
      presentation === "editorial"
        ? "justify-between gap-md py-md text-lg font-semibold tracking-tight text-foreground"
        : "justify-between gap-md py-md text-sm leading-5 font-medium text-foreground",
  };
}

// Use the native expanded state for both standalone and Radix questions.
export const disclosureIndicator =
  "size-4 shrink-0 text-muted-foreground transition-[rotate,background-color,color] duration-[calc(var(--transition-medium)*var(--motion-scale,1))] ease-(--ease-in-out) group-aria-expanded:rotate-180 motion-reduce:transition-none group-[.numbered-question]:size-11 group-[.numbered-question]:rounded-full group-[.numbered-question]:bg-muted group-[.numbered-question]:p-3.5 group-[.numbered-question]:text-foreground group-[.numbered-question[aria-expanded=true]]:bg-primary group-[.numbered-question[aria-expanded=true]]:text-primary-foreground";
