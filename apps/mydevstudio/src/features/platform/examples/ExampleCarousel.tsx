import { portfolioExamples } from "./data";
import { ExampleCarouselClient } from "./ExampleCarouselClient";

export function ExampleCarousel() {
  return <ExampleCarouselClient items={portfolioExamples} />;
}
