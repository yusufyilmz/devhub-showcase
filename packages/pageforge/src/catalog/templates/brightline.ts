import type { PageForgePageDraft } from "@internal/types/page";

import { designKit } from "./design-kit";

/** "Brightline Repairs" from the Studio design file: a request form, prices and three steps. */
export function brightlineHome(): PageForgePageDraft {
  const kit = designKit(200);
  const job = (title: string, body: string, price: string) =>
    kit.card(title, { body, description: price });
  const step = (title: string, body: string) =>
    kit.card(title, { body, card: { layout: "plain", type: "ghost" } });

  kit.row(
    { leftPercent: 56 },
    {
      header: {
        actions: [
          kit.button("Request a visit", { anchor: "visit", type: "anchor" }),
          kit.button("See services", { anchor: "services", type: "anchor" }, "outline"),
        ],
        description:
          "Plumbing, shelves, doors and the list on your fridge. Riverside and nearby streets.",
        eyebrow: "Taking jobs this week",
        title: "Small repairs, done properly and on time.",
        variant: "display-lg",
      },
    },
    {
      anchor: "visit",
      content: [kit.text("", { inquiry: {} })],
      header: { title: "Tell us what is broken" },
    },
  );
  kit.row(
    {},
    {
      anchor: "services",
      content: [
        kit.group({ layout: "row" }, [
          job("Taps and leaks", "Drips, traps, toilet cisterns.", "from €45"),
          job("Doors and windows", "Sticking, drafts, locks.", "from €40"),
          job("Shelves and mounting", "Walls checked first.", "from €35"),
        ]),
        kit.group({ layout: "row" }, [
          job("Flat-pack assembly", "Wardrobes, kitchens, desks.", "from €50"),
          job("Small painting", "Patches, one room, trim.", "Price on request"),
          job("The fridge list", "Five small jobs, one visit.", "from €90"),
        ]),
      ],
      header: {
        description: "Prices cover the first hour. Parts are billed at cost.",
        title: "What we fix",
        variant: "display-sm",
      },
    },
  );
  kit.row(
    {},
    {
      background: { radius: "xl", surface: "muted" },
      content: [
        kit.group({ layout: "row" }, [
          step("1. Describe it", "A photo helps more than words."),
          step("2. Agree a price", "Fixed before work starts."),
          step("3. Done and tidied", "Pay after you have checked it."),
        ]),
      ],
      header: { title: "Three steps, no surprises", variant: "display-sm" },
    },
  );
  kit.row(
    {},
    {
      alignment: "center",
      header: {
        actions: [kit.button("Request a visit", { anchor: "visit", type: "anchor" })],
        description: "Most visits happen within a week.",
        title: "Something on the list?",
        variant: "display-sm",
      },
    },
  );
  return kit.page("Home");
}
