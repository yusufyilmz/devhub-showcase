import type { ReactNode } from "react";

export type FAQListProps = {
  className?: string;
  items: readonly { id?: string; question: string; answer: ReactNode }[];
};
