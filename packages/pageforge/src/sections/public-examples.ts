import type { StoryContent } from "./section-content";

// The published document holds only the author's copy. These examples reuse the
// fictional stories from the pre-extraction catalog at 57714774^, without its
// account state, sample URLs, submission handlers, images or shopping sessions.
function example(
  title: string,
  description: string,
  items: [string, string, string?][],
): StoryContent {
  return {
    description,
    items: items.map(([heading, body, value]) => ({ body, title: heading, value })),
    title,
  };
}
export const publicEditorialExamples = {
  announcement: example("Shop announcements", "Small objects, big personalities", [
    ["Open studio", "Visit the showroom on Saturday to try the new lamps."],
    ["New arrivals", "The Wave vase is back in stock."],
  ]),
  "article-content": example("The art of paying attention", "By Mira Okafor · 6 minutes", [
    [
      "The quiet part of the day",
      "The kettle takes four minutes. For most of last year I spent them reading something I would not remember, which is a strange way to spend the only quiet part of a day.",
    ],
    [
      "What the garden keeps",
      "This winter I tried standing still instead. The window does more than I had given it credit for. The light arrives on the far wall first, then the table, then the cup.",
    ],
  ]),
  "article-intro-reading-layout": example(
    "What we keep when we slow down",
    "Notes from the studio",
    [
      ["Written by", "Jun Park"],
      ["Published", "8 Dec 2026"],
      ["Reading time", "6 min"],
    ],
  ),
  "cart-and-checkout": example(
    "How to order",
    "Example shopping guide. Checkout happens in the shop.",
    [
      ["Choose a finish", "Check the size and colour before adding an item to your bag."],
      ["Review your bag", "Check the quantity, delivery estimate and subtotal in the shop."],
      ["Confirm payment", "Use the shop's checkout to choose delivery and pay securely."],
    ],
  ),
  "collection-grid": example("Showroom", "Sample collection · Prices in euros", [
    ["Wobble cup", "Stoneware · Tomato", "€18"],
    ["Sunny lamp", "Table light", "€64"],
    ["Loop tray", "Desk accessories", "€24"],
    ["Wave vase", "Handmade ceramics", "€32"],
  ]),
  "contact-form": example(
    "Tell me about your project",
    "Example inquiry brief. Connect a contact link before sharing.",
    [
      ["Project scope", "What are you making, and who will use it?"],
      ["Timing", "When would you like to start?"],
      ["Your email", "Include a return address in your message."],
    ],
  ),
  downloads: example(
    "Resources",
    "Sample resource guide. Only share files cleared for public access.",
    [
      ["Curriculum vitae", "A summary of work experience and education."],
      ["Studio brief", "An outline for a project kickoff."],
      ["Planning worksheet", "A short exercise to agree on goals, dates and responsibilities."],
    ],
  ),
  "event-detail": example(
    "Fieldwork in public space",
    "Example workshop with Alex Morgan. Registration is closed.",
    [
      ["Date and time", "19 December 2026 · 10:00–12:00 · Europe/Madrid (UTC+1)"],
      ["Location", "Open Studio, Madrid"],
      ["Session", "A fieldwork session on recording how people use shared public spaces."],
    ],
  ),
  "job-detail": example("Product designer at Cedar Studio", "Remote · Full time", [
    ["Responsibilities", "Design and test accessible tools."],
    ["Requirements", "Experience shipping digital products."],
    ["Benefits", "Flexible hours and a learning budget."],
  ]),
  "job-tracker": example("Hiring progress", "Sample public hiring stages for a fictional role", [
    ["Applications", "The team reviews work samples."],
    ["Interviews", "Meet the design and research teams."],
    ["Decision", "The hiring team contacts applicants directly."],
  ]),
  newsletter: example("Studio dispatch", "Sample newsletter introduction", [
    [
      "A letter each month",
      "Behind the scenes of current work, upcoming workshops and new resources.",
    ],
    ["In the next issue", "How we tested the archive with visitors."],
  ]),
  "order-summary": example("Order summary", "Sample pricing breakdown · One Wobble cup in Tomato", [
    ["Subtotal", "€18.00"],
    ["Tax", "Included"],
    ["Delivery", "Studio pickup"],
    ["Total", "€18.00"],
  ]),
  "product-detail": example("Wobble cup", "Sample product · Tomato · €18", [
    ["Material", "Stoneware with a deliberate lean. Holds 300 ml."],
    ["Care", "Dishwasher safe"],
    ["Size", "9 cm tall"],
    ["Sends in", "3 to 5 days"],
  ]),
  "project-facts-case-study": example("Project facts", "The Atlas archive", [
    ["Role", "Frontend"],
    ["Scope", "Mapping tools"],
    ["Deliverable", "Web application"],
  ]),
  referrals: example("Working together", "Example referral notes", [
    ["A good fit", "Small teams building archives or improving public digital services."],
    ["Introductions", "Please ask both people before sharing contact details."],
  ]),
  reviews: example("Studio reviews", "Sample comments from fictional collaborators", [
    [
      "Morgan Lee",
      "The new search saved us a trip to the paper archive every time a client asked for a sample.",
    ],
    ["Jun Park", "I could find the old cover designs by colour in a few seconds."],
  ]),
  "role-overview": example("Product designer", "Cedar Studio · Remote", [
    ["Team", "Design accessible digital tools for local teams."],
    ["Compensation", "€55,000–€70,000"],
  ]),
  "social-feed": example("From the sketchbook", "Sample posts selected by the studio.", [
    ["Form study", "Experiments in shape, rhythm and balance."],
    ["Signal cover", "Finding patterns in noise."],
  ]),
  summary: example("Alex Morgan", "Independent developer at Atlas Studio", [
    ["The Atlas archive", "A searchable archive for a local design studio."],
    [
      "My contribution",
      "I worked with the team to turn a wall of print samples into a collection visitors can search by year, paper and process.",
    ],
  ]),
} satisfies Record<string, StoryContent>;

export const publicEditorialRecipes = [
  { kind: "Summary", layout: "split", source: "summary" },
  { collection: "facts", kind: "Project facts", source: "project-facts-case-study" },
  { kind: "Download guide", layout: "stack", source: "downloads" },
  { collection: "facts", kind: "Article intro", source: "article-intro-reading-layout" },
  { kind: "Article content", layout: "stack", source: "article-content" },
  { kind: "Social feed highlights", layout: "row", source: "social-feed" },
  { kind: "Announcement", layout: "row", source: "announcement" },
  { kind: "Contact form brief", layout: "stack", source: "contact-form" },
  { kind: "Newsletter introduction", layout: "split", source: "newsletter" },
  { collection: "facts", kind: "Product detail", source: "product-detail" },
  { kind: "Collection grid", source: "collection-grid" },
  { collection: "steps", kind: "Cart and checkout guide", source: "cart-and-checkout" },
  { collection: "facts", kind: "Order summary example", source: "order-summary" },
  { collection: "facts", kind: "Event detail", source: "event-detail" },
  { collection: "quotes", kind: "Review examples", source: "reviews" },
  { kind: "Referral guide", layout: "stack", source: "referrals" },
  { collection: "facts", kind: "Role overview", source: "role-overview" },
  { kind: "Job detail", layout: "stack", source: "job-detail" },
  { collection: "steps", kind: "Job tracker example", source: "job-tracker" },
] as const;
