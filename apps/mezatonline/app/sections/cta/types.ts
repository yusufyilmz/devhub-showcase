import type { ComponentProps, ReactNode } from "react";

export type CTABlockProps = Omit<ComponentProps<"section">, "title"> & {
  actions?: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingId: string;
  note?: ReactNode;
  title: ReactNode;
  variant?: "landing" | "standard";
};

export type CTASectionOptions = {
  action: { href: string; label: ReactNode };
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingId?: string;
  note?: ReactNode;
  sectionId?: string;
  title: ReactNode;
  variant?: "landing" | "standard";
};
