import type { ComponentProps, ReactNode } from "react";

import type { CardVariants } from "./styles";

export type CardType = NonNullable<CardVariants["type"]>;
export type CardLayout = NonNullable<CardVariants["layout"]>;

export type CardProps = Omit<ComponentProps<"article">, "title"> & {
  /** Surface treatment. Matches the Figma `Type` property. */
  type?: CardType;
  /** Stack adds padding and gap; plain leaves the content unpadded. */
  layout?: CardLayout;
  title?: ReactNode;
  description?: ReactNode;
  /** Set false to hide the description (Figma `Show description`). */
  showDescription?: boolean;
  /** Set false to hide the body (Figma `Show body`). */
  showBody?: boolean;
  children?: ReactNode;
};
