import type { ComponentProps } from "react";

import { cn } from "../../styles/cn";
import type { BackgroundProps } from "../background/types";
import { PageBackground } from "./PageBackground";

const widths = {
  "2xl": "max-w-[90rem]",
  full: "max-w-none",
  lg: "max-w-5xl",
  md: "max-w-4xl",
  sm: "max-w-xl",
  xl: "max-w-6xl",
} as const;

export type PageMainProps = ComponentProps<"div"> & {
  /** Any `Background` settings, drawn across the window behind this page. */
  background?: BackgroundProps;
  /** Content width, from forms (`sm`) to boards and calendars (`2xl`). */
  width?: keyof typeof widths;
};

/** A page's content column. `PageLayout` owns the `main`, header, footer and skip link. */
export function PageMain({
  background,
  children,
  className,
  width = "lg",
  ...props
}: PageMainProps) {
  return (
    <>
      {background && <PageBackground {...background} />}
      <div
        className={cn(
          "mx-auto grid w-full grid-cols-1 gap-lg px-md py-xl",
          widths[width],
          className,
        )}
        tabIndex={-1}
        {...props}
      >
        {children}
      </div>
    </>
  );
}
