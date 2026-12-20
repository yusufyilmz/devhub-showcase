import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type SitePreviewView = "portfolio" | "cv";

export type SitePreviewProps = {
  address: string;
  portfolio: ReactNode | ((openCv: () => void) => ReactNode);
  cv: ReactNode;
  caption?: ReactNode;
  footer?: ReactNode;
  viewport?: "wide" | "compact";
  defaultView?: SitePreviewView;
  view?: SitePreviewView;
  onViewChange?: (view: SitePreviewView) => void;
  id?: string;
  className?: string;
  /** Scope authored appearance to the preview surface and its documents. */
  frameProps?: Omit<ComponentPropsWithoutRef<"div">, "children" | "dangerouslySetInnerHTML"> & {
    [attribute: `data-${string}`]: string | undefined;
  };
  classNames?: Partial<
    Record<
      "toolbar" | "tabs" | "tab" | "caption" | "chrome" | "indicators" | "address" | "panel",
      string
    >
  >;
};
