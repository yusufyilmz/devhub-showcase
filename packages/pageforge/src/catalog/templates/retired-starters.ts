import type { Starter } from "./starter-kit";
import { copy, fixtureId, intro, link, starterPage } from "./starter-kit";

/**
 * Earlier versions of starters whose content has since changed. Published sites copy their
 * content when they are created, so these versions are never shown in the gallery. They stay
 * accepted so retries of requests that still carry an old key create the same site.
 */
const restaurantMenuV1 = {
  category: "Business",
  id: "restaurant-menu",
  label: "Restaurant and QR Menu",
  pages: [
    starterPage(40, "intro", "Home", "flow", [
      intro("Olive & Ember", "A seasonal neighbourhood restaurant."),
      copy("Opening hours", "Tuesday to Sunday, 12:00 to 22:00. Closed Monday."),
      link("View the menu", { pageId: fixtureId(41), type: "page" }),
      link("Open sample booking", { type: "external", url: "https://example.com/booking" }),
    ]),
    starterPage(41, "menu", "Menu", "flow", [
      {
        body: "Ask the team about allergies before ordering.",
        heading: "Seasonal menu",
        kind: "text",
        menu: {
          categories: [
            {
              items: [
                { dietary: "Vegan", name: "Marinated olives", price: 0 },
                { dietary: "Vegetarian", name: "Market salad", price: 6.5 },
              ],
              name: "Small plates",
            },
            {
              items: [
                { dietary: "Vegan", name: "Wood-fired vegetables", price: 12.5 },
                { name: "Catch of the day" },
              ],
              name: "Mains",
            },
          ],
          currency: "EUR",
        },
        schemaVersion: 1,
      },
    ]),
  ],
  version: 1,
} satisfies Starter;

const portfolioV1 = {
  category: "Personal and creative",
  id: "portfolio",
  label: "Portfolio",
  pages: [
    starterPage(10, "intro", "Home", "split-scroll", [
      intro("Alex Rivera", "Independent designer and frontend engineer."),
      copy("About", "I build accessible product interfaces and design systems."),
      copy(
        "Projects",
        "Field Notes · a searchable archive. Studio Kit · a reusable component library.",
      ),
      copy("Experience", "Studio North · frontend engineer. Paper Works · product designer."),
      link("Contact Alex", { pageId: fixtureId(11), type: "page" }),
    ]),
    starterPage(11, "contact", "Contact", "flow", [
      copy("Contact", "For project inquiries, describe your team, goals and timing."),
      link("Open inquiry form", { type: "external", url: "https://example.com/inquiry" }),
    ]),
  ],
  version: 1,
} satisfies Starter;

const serviceEventV1 = {
  category: "Business",
  id: "service-event",
  label: "Service and Event",
  pages: [
    starterPage(90, "intro", "Home", "cover", [
      intro("Gather Studio", "Planning and facilitation for workshops and small events."),
      copy("Events we support", "Team workshops, community gatherings and small private events."),
      link("See services", { pageId: fixtureId(91), type: "page" }),
    ]),
    starterPage(91, "services", "Services", "flow", [
      copy("Workshop facilitation", "Share your group size, goals and accessibility requirements."),
      copy(
        "No dates listed",
        "Send a date inquiry and wait for confirmation before making arrangements.",
      ),
      link("Open sample availability inquiry", {
        type: "external",
        url: "https://example.com/availability",
      }),
    ]),
  ],
  version: 1,
} satisfies Starter;

export const pageForgeRetiredStarters: readonly Starter[] = [
  restaurantMenuV1,
  portfolioV1,
  serviceEventV1,
];
