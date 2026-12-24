import type { RecipeSceneKey } from "../../document/recipes/scenes";

// Original guidance written for MyStudio. Each reference describes one recipe scene.
// Tags are short words in English and Turkish. Search matches them against the brief.
export type DesignReference = {
  id: string;
  scene: RecipeSceneKey;
  title: string;
  idea: string;
  mood: readonly string[];
  subject: readonly string[];
  goodUses: readonly string[];
};

export const designReferences: readonly DesignReference[] = [
  {
    goodUses: ["first screen of a small site", "a personal brand"],
    id: "ref-intro-centered",
    idea: "One centred statement that names the offer, with a single clear sentence under it.",
    mood: ["calm", "focused", "editorial", "sakin"],
    scene: "intro-centered",
    subject: ["studio", "portfolio", "independent practice", "atölye", "portfolyo"],
    title: "Centred opening",
  },
  {
    goodUses: ["local business", "service introduction"],
    id: "ref-intro-stacked",
    idea: "A left-aligned headline and text that reads like a short letter to the visitor.",
    mood: ["warm", "direct", "personal", "samimi"],
    scene: "intro-stacked",
    subject: ["bakery", "shop", "clinic", "restaurant", "kafe", "dükkan"],
    title: "Left-aligned opening",
  },
  {
    goodUses: ["about the team", "a note on process"],
    id: "ref-prose",
    idea: "A long-form text section that lets the copy carry the page without decoration.",
    mood: ["quiet", "honest", "sade"],
    scene: "prose",
    subject: ["story", "about", "process", "hakkında", "hikaye"],
    title: "Written section",
  },
  {
    goodUses: ["call to action after the offer", "closing line"],
    id: "ref-action",
    idea: "One button that moves the visitor to the next step, with its label taken from the brief.",
    mood: ["clear", "confident", "net"],
    scene: "action",
    subject: ["booking", "contact", "enrolment", "randevu", "kayıt", "iletişim"],
    title: "Single button",
  },
  {
    goodUses: ["what is included", "a list of services"],
    id: "ref-features",
    idea: "Short cards that name what the service includes, one line each.",
    mood: ["organised", "practical", "düzenli"],
    scene: "features",
    subject: ["service", "software", "class", "hizmet", "ders"],
    title: "Feature list",
  },
  {
    goodUses: ["comparing options", "membership tiers"],
    id: "ref-pricing",
    idea: "A price table with one line per option. Prices come only from the brief.",
    mood: ["transparent", "plain", "açık"],
    scene: "pricing",
    subject: ["plans", "membership", "pass", "price", "fiyat", "paket", "üyelik"],
    title: "Price table",
  },
  {
    goodUses: ["social proof with permission", "after a service list"],
    id: "ref-testimonials",
    idea: "Quotes from real people, shown exactly as the owner supplied them.",
    mood: ["warm", "trustworthy", "güvenilir"],
    scene: "testimonials",
    subject: ["reviews", "clients", "members", "yorum", "müşteri"],
    title: "Quotes",
  },
  {
    goodUses: ["track record", "numbers from the brief"],
    id: "ref-stats",
    idea: "A row of key numbers, each with a short label. Every number must be in the brief.",
    mood: ["precise", "confident", "net"],
    scene: "stats",
    subject: ["years", "projects", "results", "sayı", "proje"],
    title: "Key numbers",
  },
  {
    goodUses: ["how it works", "onboarding"],
    id: "ref-steps",
    idea: "Numbered steps from first contact to delivery, in the order the visitor will live them.",
    mood: ["calm", "orderly", "düzenli"],
    scene: "steps",
    subject: ["process", "onboarding", "booking", "süreç", "adım"],
    title: "Numbered steps",
  },
  {
    goodUses: ["answering objections", "delivery and returns"],
    id: "ref-faq",
    idea: "Questions a visitor would ask, each with a direct answer from the brief.",
    mood: ["helpful", "open", "yardımsever"],
    scene: "faq",
    subject: ["questions", "policies", "sss", "soru", "sorular"],
    title: "Questions and answers",
  },
];
