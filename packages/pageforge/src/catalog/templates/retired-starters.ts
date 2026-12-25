import type { Starter } from "./starter-kit";
import { copy, fixtureId, intro, link, list, starterPage } from "./starter-kit";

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

const restaurantMenuV2 = {
  category: "Business",
  id: "restaurant-menu",
  label: "Restaurant and QR Menu",
  pages: [
    starterPage(40, "intro", "Home", "flow", [
      intro(
        "Olive & Ember",
        "A seasonal, wood-fired neighbourhood kitchen. Sample copy: replace the name, dishes and details with your own.",
      ),
      list("features", "Why guests come back", [
        {
          body: "Vegetables and fish from a short list of growers, changed with the seasons.",
          icon: "sparkles",
          title: "Seasonal menu",
        },
        {
          body: "Small plates for sharing, then a short list of wood-fired mains.",
          icon: "check",
          title: "Shared plates",
        },
        {
          body: "Ask the team about allergies and dietary needs before you order.",
          icon: "star",
          title: "Dietary care",
        },
      ]),
      copy("Opening hours", "Tuesday to Sunday, 12:00 to 22:00. Closed Monday. Sample hours."),
      copy(
        "Find us",
        "Sample address: 12 Example Street. Ask about private dining for groups of up to twelve.",
      ),
      link("View the menu", { pageId: fixtureId(41), type: "page" }),
      link("Open sample booking", { type: "external", url: "https://example.com/booking" }),
    ]),
    starterPage(41, "menu", "Menu", "flow", [
      {
        body: "Prices in euros. Ask the team about allergies before ordering.",
        heading: "Seasonal menu",
        kind: "text",
        menu: {
          categories: [
            {
              items: [
                { dietary: "Vegan", name: "Marinated olives", price: 4.5 },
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
            {
              items: [
                { dietary: "Vegetarian", name: "Olive oil cake", price: 6 },
                { dietary: "Vegan", name: "Dark chocolate sorbet", price: 5.5 },
              ],
              name: "Desserts",
            },
          ],
          currency: "EUR",
        },
        schemaVersion: 1,
      },
    ]),
  ],
  version: 2,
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

const portfolioV2 = {
  category: "Personal and creative",
  id: "portfolio",
  label: "Portfolio",
  pages: [
    starterPage(10, "intro", "Home", "split-scroll", [
      intro(
        "Alex Rivera",
        "Independent designer and frontend engineer. Sample profile: replace it with your own work.",
      ),
      copy(
        "Projects",
        "Field Notes · a searchable archive for a small print and photo collection. Studio Kit · a reusable component library for teams building forms and workflows.",
      ),
      copy(
        "About",
        "I build accessible product interfaces and design systems with the teams who use them.",
      ),
      list("steps", "Experience", [
        {
          body: "Frontend and design-system work for a small product team.",
          meta: "2022 to present",
          title: "Frontend engineer · Studio North",
        },
        {
          body: "Interface design and prototyping for print and web projects.",
          meta: "2019 to 2022",
          title: "Product designer · Paper Works",
        },
      ]),
      link("Contact Alex", { pageId: fixtureId(11), type: "page" }),
    ]),
    starterPage(11, "contact", "Contact", "flow", [
      copy(
        "Contact",
        "For project inquiries, describe your team, goals and timing. Sample text: replace it with your own availability.",
      ),
      link("Open inquiry form", { type: "external", url: "https://example.com/inquiry" }),
    ]),
  ],
  version: 2,
} satisfies Starter;

const localServiceV1 = {
  category: "Business",
  id: "local-service",
  label: "Local Service and Clinic",
  pages: [
    starterPage(200, "intro", "Home", "flow", [
      intro(
        "Physiotherapy that gets you moving again",
        "Riverside Physio · Evening and weekend appointments · Add a clinic photo from your media library.",
      ),
      list("features", "Treatments", [
        {
          body: "Recovery plans for sprains and strains.",
          icon: "check",
          meta: "45 min",
          title: "Sports injuries",
        },
        {
          body: "Relief for neck and lower back pain.",
          icon: "check",
          meta: "45 min",
          title: "Back and neck",
        },
        {
          body: "Guided rehab after surgery.",
          icon: "check",
          meta: "60 min",
          title: "Post-op rehab",
        },
      ]),
      list(
        "stats",
        undefined,
        [
          { meta: "4.9 ★", title: "from 300+ reviews" },
          { meta: "15 yrs", title: "clinical experience" },
          { meta: "Same week", title: "appointments" },
        ],
        { surface: "muted", width: "bleed" },
      ),
      list("testimonials", "Patients say", [
        {
          body: "Back running in six weeks after a knee injury.",
          meta: "Patient",
          title: "Chloe R.",
        },
        {
          body: "Clear explanations and exercises I could do at home.",
          meta: "Patient",
          title: "Ahmed K.",
        },
      ]),
      list("faq", "Before your visit", [
        {
          body: "No, you can book directly without a doctor's referral.",
          title: "Do I need a referral?",
        },
        {
          body: "Most private insurers are accepted. Bring your policy number.",
          title: "Is it covered by insurance?",
        },
      ]),
      list("links", "Book or get in touch", [
        {
          highlight: true,
          icon: "calendar",
          title: "Book an appointment",
          url: "https://example.com/book",
        },
        { icon: "phone", title: "Call the clinic", url: "https://example.com/call" },
        { icon: "location", title: "Directions", url: "https://maps.example.com/riverside" },
      ]),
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
  restaurantMenuV2,
  portfolioV1,
  portfolioV2,
  localServiceV1,
  serviceEventV1,
];
