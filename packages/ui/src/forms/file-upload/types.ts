import type { ComponentProps } from "react";

export type FileUploadProps = Pick<
  ComponentProps<"input">,
  "accept" | "disabled" | "id" | "name" | "onChange"
> & {
  browseLabel?: string;
  className?: string;
  emptyLabel?: string;
  error?: string;
  /** Display name of an existing attachment, shown until a new file is selected. */
  filename?: string;
  helperText?: string;
  label: string;
};
