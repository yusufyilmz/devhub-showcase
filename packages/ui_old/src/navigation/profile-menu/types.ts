import type { ComponentType } from "react";

export type ProfileMenuIcon = ComponentType<{
  "aria-hidden"?: boolean | "true";
  className?: string;
}>;

export type ProfileMenuLink = {
  href: string;
  icon?: ProfileMenuIcon;
  label: string;
};

export type ProfileMenuGroup = {
  id: string;
  items: readonly ProfileMenuLink[];
  label?: string;
};

export type ProfileMenuSignOut = {
  busy?: boolean;
  label?: string;
  onSignOut: () => void;
  pendingLabel?: string;
};

export type ProfileMenuIdentityProps = {
  avatarSrc?: string;
  initials: string;
  subtitle?: string;
  title: string;
};

export type ProfileMenuProps = ProfileMenuIdentityProps & {
  /** `compact` is an avatar-only trigger; `full` shows the name, subtitle and a chevron. */
  layout?: "compact" | "full";
  failure?: string;
  groups: readonly ProfileMenuGroup[];
  menuLabel?: string;
  signOut?: ProfileMenuSignOut;
};
