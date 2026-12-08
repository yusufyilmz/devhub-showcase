import type { ReactNode } from "react";

export type SettingsRowProps = {
  className?: string;
  description?: ReactNode;
  icon?: ReactNode;
  title: string;
} & (
  | { variant?: "information" }
  | {
      variant: "switch";
      checked?: boolean;
      defaultChecked?: boolean;
      disabled?: boolean;
      onCheckedChange?: (checked: boolean) => void;
    }
);
