import type { PageHeadingProps } from "../../typography/page-heading/types";

export interface PageHeaderCompositionProps extends PageHeadingProps {
  variant: "composition";
}

export type PageHeaderProps =
  | { subtitle: string; title: string; variant?: "centered" }
  | PageHeaderCompositionProps;
