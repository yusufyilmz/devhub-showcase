import { type ReactNode, useId } from "react";

import { Separator } from "../../layout/separator";
import { SectionHeading, type SectionHeadingProps } from "../../sections/core/section-heading";
import { cn } from "../../styles/cn";

export type BoardProps = {
  /** Ordered BoardColumn elements. The host owns drag, selection and persistence. */
  children: ReactNode;
  heading?: Pick<SectionHeadingProps, "title" | "description" | "level">;
  /** Accessible name when the heading is hidden. */
  label?: string;
  className?: string;
};

/** A board with a shared heading and horizontally scrollable columns. */
export function Board({ heading, children, label = "Board", className }: BoardProps) {
  const id = useId();
  return (
    <section
      aria-label={heading ? undefined : label}
      aria-labelledby={heading ? id : undefined}
      className={cn(
        "flex w-full min-w-0 flex-col gap-md rounded-xl border border-border/75 bg-card p-lg text-card-foreground shadow-md",
        className,
      )}
      data-slot="board"
    >
      {heading && (
        <>
          <SectionHeading
            {...heading}
            className="gap-sm @min-[33rem]:[&_[data-heading-variant]]:text-[1.92rem]!"
            id={id}
            layout="responsive"
          />
          <Separator />
        </>
      )}
      <fieldset
        aria-label="Board columns"
        className="-m-(--spacing-md) flex min-w-0 items-start gap-md overflow-x-auto overscroll-x-contain rounded-xl p-md [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-ring [&>*]:shrink-0 [&::-webkit-scrollbar]:hidden"
        data-slot="board-columns"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to scroll even when columns have no actions.
        tabIndex={0}
      >
        {children}
      </fieldset>
    </section>
  );
}
