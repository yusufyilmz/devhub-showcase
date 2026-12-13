import type * as React from "react";

export interface NotFoundLinkProps {
  children: React.ReactNode;
  className: string;
  href: string;
  to: string;
}

export interface NotFoundProps {
  buttonText?: string;
  className?: string;
  description?: string;
  homeHref?: string;
  LinkComponent?: React.ComponentType<NotFoundLinkProps>;
  onReturnHome?: () => void;
  secondaryAction?: React.ReactNode;
  title?: string;
}
