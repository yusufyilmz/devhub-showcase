import type * as React from "react";

import type * as DialogPrimitive from "@radix-ui/react-dialog";

import type { radixDialogStyles } from "./styles";

export type DialogContentOptions = React.ComponentProps<typeof DialogPrimitive.Content> & {
  portalContainer?: React.ComponentProps<typeof DialogPrimitive.Portal>["container"];
  showCloseButton?: boolean;
  size?: keyof typeof radixDialogStyles.sizes;
};
