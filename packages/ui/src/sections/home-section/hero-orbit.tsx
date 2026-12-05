import "./sites.css";

import type { Locale } from "@shared/i18n";

import { LivingWebsiteCanvas } from "../../icons/living-website-canvas";

export function HomeHeroOrbit({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="home-hero-orbit pointer-events-none relative isolate mx-auto w-[calc(100%-0.5rem)] max-w-[400px] @min-[67rem]:max-w-[510px]">
      <div aria-hidden="true" className="home-hero-orbit-light" />
      <LivingWebsiteCanvas locale={locale} />
    </div>
  );
}
