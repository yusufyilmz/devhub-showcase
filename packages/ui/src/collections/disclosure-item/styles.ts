import type { DisclosureItemPresentation } from "./DisclosureItem";

export function disclosureFrame(presentation: DisclosureItemPresentation) {
  switch (presentation) {
    case "chapter":
    case "numbered":
      return "@container rounded-2xl border border-border bg-card text-card-foreground shadow-md transition-colors motion-duration-fast hover:border-primary data-[state=open]:border-2 data-[state=open]:border-primary has-focus-visible:outline-2 has-focus-visible:outline-primary";
    case "standalone":
      return "rounded-lg border border-border bg-card px-3 text-card-foreground";
    default:
      return "rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-primary";
  }
}
export function disclosureTitle(presentation: DisclosureItemPresentation) {
  if (presentation === "editorial") return "text-lg font-semibold tracking-tight";
  if (presentation === "chapter") return "font-semibold tracking-tight";
  return undefined;
}

export const numberedQuestion =
  "numbered-question gap-sm @sm:gap-lg text-base leading-6 font-normal";

// Use the native expanded state for both standalone and Radix questions.
export const disclosureIndicator =
  "size-4 shrink-0 text-muted-foreground transition-[rotate,background-color,color] duration-[calc(var(--transition-medium)*var(--motion-scale,1))] ease-(--ease-in-out) group-aria-expanded:rotate-180 motion-reduce:transition-none group-[.numbered-question]:size-11 group-[.numbered-question]:rounded-full group-[.numbered-question]:bg-muted group-[.numbered-question]:p-3.5 group-[.numbered-question]:text-foreground group-[.numbered-question[aria-expanded=true]]:bg-primary group-[.numbered-question[aria-expanded=true]]:text-primary-foreground";

export const numberedAnswer = "text-base leading-6 text-muted-foreground @sm:ps-(--spacing-xl)";
