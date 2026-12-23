import type { ComponentProps, ReactNode } from "react";

export type LibraryWorkflow = {
  id: string;
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  action: ReactNode;
  note?: ReactNode;
};

export type LibraryBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  eyebrow?: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  /** The headline number beside the introduction. */
  stat: { value: ReactNode; label: ReactNode; note: ReactNode; caption: ReactNode };
  /** Ways to start, shown as cards under `children`. */
  workflows?: readonly LibraryWorkflow[];
};
