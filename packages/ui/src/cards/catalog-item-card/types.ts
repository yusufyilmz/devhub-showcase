import type { MouseEventHandler, ReactNode } from "react";

export type CatalogItemAction = { label: string } & (
  | { href: string; onClick?: never }
  | { href?: never; onClick: MouseEventHandler<HTMLButtonElement> }
);

export type CatalogItemCardProps = {
  className?: string;
  kind: "app" | "content" | "page" | "template";
  kindLabel?: string;
  metadata?: string;
  preview?: ReactNode;
  primaryAction?: CatalogItemAction;
  secondaryAction?: CatalogItemAction;
  state?: "default" | "selected" | "unavailable";
  status?: string;
  summary?: string;
  title: string;
};
