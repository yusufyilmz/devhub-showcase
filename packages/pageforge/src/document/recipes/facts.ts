import type { PageRecipe, RecipeItem, RecipePage, RecipeSection } from "./recipe-schema";

export type RemovedFact = { path: string; value: string };
export type FactCheck = { recipe: PageRecipe; removed: RemovedFact[] };

// Lowercase, one space, and typographic quotes made plain, so that the brief can be matched.
function normalize(value: string) {
  return value
    .normalize("NFC")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// Digits without thousands separators, so that "1.200 TL" and "1200 TL" match.
const digits = (value: string) => value.replace(/[.,\s]/g, "");

const figure = /([€$£₺]\s?)?(\d+(?:[.,]\d+)*)(\s?(?:%|€|\$|£|₺|tl|eur|usd|gbp|try)(?!\w))?/gi;
const email = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
const link = /https?:\/\/[^\s)"']+/gi;

function briefFigures(brief: string) {
  return new Set([...brief.matchAll(/\d+(?:[.,]\d+)*/g)].map(([value]) => digits(value)));
}

// Single digits such as step numbers are not facts. Any other figure, or a figure with a
// currency or percent sign, must appear in the brief.
export function textHasInventedFact(value: string, brief: string) {
  const normalizedBrief = normalize(brief);
  const figures = briefFigures(brief);
  for (const [, prefix, amount = "", suffix] of value.matchAll(figure)) {
    const significant = amount.replace(/[.,]/g, "").length > 1 || Boolean(prefix || suffix);
    if (significant && !figures.has(digits(amount))) return true;
  }
  for (const address of value.match(email) ?? []) {
    if (!normalizedBrief.includes(normalize(address))) return true;
  }
  for (const url of value.match(link) ?? []) {
    if (!normalizedBrief.includes(normalize(url))) return true;
  }
  return false;
}

// A testimonial quote and the name beside it must appear word for word in the brief.
function quoteIsInBrief(value: string, brief: string) {
  return !value || normalize(brief).includes(normalize(value));
}

export function checkRecipeFacts(recipe: PageRecipe, brief: string): FactCheck {
  const removed: RemovedFact[] = [];
  const note = (path: string, value: string) => removed.push({ path, value });
  const checked = (path: string, value: string) => {
    if (!value || !textHasInventedFact(value, brief)) return value;
    note(path, value);
    return "";
  };

  const pages = recipe.pages.map((page, pageIndex): RecipePage => {
    const pagePath = `pages[${pageIndex}]`;
    const sections = page.sections.map((section, sectionIndex): RecipeSection => {
      const path = `${pagePath}.sections[${sectionIndex}]`;
      const testimonial = section.scene === "testimonials";
      const items: RecipeItem[] = [];
      section.items.forEach((item, itemIndex) => {
        const itemPath = `${path}.items[${itemIndex}]`;
        if (testimonial) {
          const quoted: [string, string][] = [
            ["title", item.title],
            ["body", item.body],
          ];
          const invalid = quoted.filter(([, value]) => !quoteIsInBrief(value, brief));
          if (invalid.length) {
            for (const [field, value] of invalid) note(`${itemPath}.${field}`, value);
            return;
          }
        }
        const next = {
          body: checked(`${itemPath}.body`, item.body),
          meta: checked(`${itemPath}.meta`, item.meta),
          title: checked(`${itemPath}.title`, item.title),
        };
        // A list item needs a title. An item whose title was removed is dropped.
        if (next.title) items.push(next);
      });
      return {
        ...section,
        body: checked(`${path}.body`, section.body),
        heading: checked(`${path}.heading`, section.heading),
        items,
        label: checked(`${path}.label`, section.label),
      };
    });
    return { ...page, sections, title: checked(`${pagePath}.title`, page.title) };
  });

  return {
    recipe: {
      ...recipe,
      missingFacts: recipe.missingFacts.map((entry, index) =>
        checked(`missingFacts[${index}]`, entry),
      ),
      pages,
      summary: checked("summary", recipe.summary),
      title: checked("title", recipe.title),
    },
    removed,
  };
}
