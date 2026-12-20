import type { ReactNode, Ref } from "react";

export const demoSections = ["Overview", "Projects", "Writing", "Contact"];
export const demoSectionIds = demoSections.map((title) => `scroll-demo-${title.toLowerCase()}`);

/** A scrolling box, so a story can show scroll behaviour without moving the whole page. */
export function ScrollDemo({ children, ref }: { children: ReactNode; ref?: Ref<HTMLDivElement> }) {
  return (
    <section
      aria-label="Scrolling demo"
      className="relative h-96 overflow-y-auto rounded-xl border border-border bg-card text-card-foreground"
      data-testid="scroll-demo"
      ref={ref}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: the scroll box must be reachable by keyboard.
      tabIndex={0}
    >
      {children}
    </section>
  );
}

export function DemoSections() {
  return demoSections.map((title, index) => (
    <section
      className="grid h-96 place-items-center border-b border-border even:bg-muted"
      id={demoSectionIds[index]}
      key={title}
    >
      <h2 className="text-2xl font-semibold">{title}</h2>
    </section>
  ));
}
