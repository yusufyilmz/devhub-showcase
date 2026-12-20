import type { ComponentProps, ReactNode } from "react";

import type { PortfolioProfile } from "@internal/types";

import type { HeroSurfaceOptions } from "../../chrome/hero/types";

export type HeroBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  headingLevel?: "h1" | "h2";
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  notes?: ReactNode;
  visual?: ReactNode;
  variant?: "standard" | "landing";
  layout?: "hero-centered" | "hero-cover" | "hero-cinematic";
  background?: Pick<HeroSurfaceOptions, "media" | "labels" | "autoPlay">;
};

export type HeroSettingsEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
