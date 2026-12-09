// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-5957
// source=packages/ui/src/sections/introduction-and-identity/hero/HeroLayouts.tsx
// component=HeroLayouts

import figma from "figma";

const instance = figma.selectedInstance;
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });
function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : "";
}
const layout = instance.getEnum("Layout", {
  Countdown: "countdown",
  Editorial: "editorial",
  Photography: "photography",
  "Split image": "split-image",
});
let props: Record<string, unknown>;
let controls = "";
if (layout === "split-image") {
  props = {
    description: text("Coaching for people who sit too much and want to keep up."),
    layout,
    title: text("Strong for the things you actually do."),
  };
  controls =
    " artwork={heroArtwork} actions={<><a href={trialUrl}>{" +
    JSON.stringify(text("Start with a trial")) +
    "}</a><a href={scheduleUrl}>{" +
    JSON.stringify(text("See the week")) +
    "}</a></>}";
} else if (layout === "editorial") {
  props = {
    description: text(
      "I design calm interfaces for busy products, then build them in React with the same care.",
    ),
    facts: [
      ["Based in", "Lisbon"],
      ["Focus", "Product · Web"],
      ["Available", "From March"],
    ].map(([label, value], index) => ({
      id: String(index),
      label: text(label),
      value: text(value),
    })),
    layout,
    title: text("Designer who ships the front end."),
  };
} else if (layout === "photography") {
  props = {
    description: text("2025 · 18 photographs"),
    layout,
    title: text("Night altitude — a series"),
  };
  controls = " artwork={photographyArtwork}";
} else {
  props = {
    buttonLabel: text("Tell me when"),
    counters: [
      ["12", "days"],
      ["07", "hours"],
      ["41", "minutes"],
    ].map(([value, label], i) => ({ id: String(i), label: text(label), value: text(value) })),
    emailLabel: "Email",
    layout,
    placeholder: text("you@example.com"),
    title: text("A reading lamp that knows when to stop."),
  };
  controls = " onSubscribe={subscribe}";
}

export default {
  example: figma.code`<HeroLayouts {...${JSON.stringify(props, null, 2)}}${controls} />`,
  id: "mydevstudio-catalog-hero-layouts",
  imports: ['import { HeroLayouts } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
