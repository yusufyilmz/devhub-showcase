import type { ComponentProps, ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

export type ProfileMenuPanelProps = ComponentProps<"div"> & {
  name: string;
  /** Handle shown under the name, such as "@handle". */
  handle?: string;
  /** Initials shown when no image is given. */
  initials: string;
  imageSrc?: string;
  /** Account actions kept visible below the destination list on mobile. */
  footer?: ReactNode;
  /** `desktop` is a fixed-width popover panel; `mobile` fills its container. */
  viewport?: "desktop" | "mobile";
  /** Accessible name of the menu region. */
  "aria-label"?: string;
};

type LinkGroup = {
  id: string;
  label?: string;
  items: readonly { href: string; icon?: LucideIcon; label: string }[];
};

export type ProfileMenuProps = ProfileMenuPanelProps &
  (
    | {
        /** Open from a compact avatar by default. */
        presentation?: "dropdown";
        /** Empty groups are skipped, including their dividers. */
        groups?: readonly LinkGroup[];
        /** Optional localized account action. The host manages the session. */
        signOut?: { label: string; onSelect: () => void; disabled?: boolean };
      }
    | { presentation: "panel"; groups?: never; signOut?: never }
  );
