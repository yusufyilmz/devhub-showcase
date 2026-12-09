export const colorSchemes = ["light", "dark"];

export const snapshotViewports = [
  { height: 800, id: "mobile", width: 320 },
  { height: 1024, id: "tablet", width: 768 },
  { height: 900, id: "desktop", width: 1280 },
];

export const heroViewports = [
  { height: 800, id: "360", width: 360 },
  { height: 844, id: "390", width: 390 },
  { height: 1024, id: "768", width: 768 },
  { height: 900, id: "1280", width: 1280 },
  { height: 960, id: "1536", width: 1536 },
];

export const paletteSample = [
  { id: "emerald", label: "Emerald + Champagne Gold" },
  { id: "indigo", label: "Royal Indigo + Gold" },
];

export const performanceBudgets = { clsFail: 0.25, clsReview: 0.1 };

export const longHeroCopy = {
  description:
    "Antika, moda, elektronik ve ev eşyaları için açık artırmaları keşfederken başlık, açıklama, eylemler ve güven notları çakışmadan ve taşmadan okunur kalmalıdır.",
  lead: "Nadir bulunan parçalar ve uzun bir çeviri satırı ",
  punchline: "gerçek teklifler ile birlikte daha uzun bir vurgu cümlesi",
};

export const pilotFixtures = {
  auction: "clock",
  item: "b1000001-0001-4001-8001-000000000001",
  member: "pilot1_c5a5ab",
};

const homeManual = "Seeded open auctions keep the home featured block populated.";
const catalogManual =
  "Catalog load failure needs an unavailable database, separate from an invalid price.";
const storeEditManual = "The owner editor needs that member's own username.";
const storeAliasManual = "A legacy store alias redirect needs a public auction store slug.";
const orderManual = "A completed order page needs that member's own order.";

export const pageSurfaces = [
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/page.tsx",
    id: "home",
    manual: homeManual,
    states: ["success"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/auctions/page.tsx",
    id: "auctions",
    states: ["success", "empty", "error"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/auctions/[slug]/page.tsx",
    id: "auction-detail",
    states: ["success", "error"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/catalog/page.tsx",
    id: "catalog",
    manual: catalogManual,
    states: ["success", "error"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/listing-policy/page.tsx",
    id: "listing-policy",
    states: ["success"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/sign-in/page.tsx",
    id: "sign-in",
    states: ["success"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/profile/page.tsx",
    id: "profile",
    states: ["error", "success"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/[username]/page.tsx",
    id: "member-store",
    states: ["success", "error"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/[username]/edit/page.tsx",
    id: "store-edit",
    manual: storeEditManual,
    states: ["error"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/[username]/items/[item]/page.tsx",
    id: "member-item",
    states: ["success"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/seller-application/page.tsx",
    id: "seller-application",
    states: ["error", "success"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/account/business-verification/page.tsx",
    id: "business-verification",
    states: ["error", "success"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/account/items/page.tsx",
    id: "account-items",
    states: ["error", "empty"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/account/auctions/page.tsx",
    id: "account-auctions",
    states: ["error", "success"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/account/orders/[slug]/page.tsx",
    id: "account-order",
    manual: orderManual,
    states: ["error"],
  },
  {
    audiences: ["guest", "member"],
    file: "app/[locale]/(marketplace)/seller-items/page.tsx",
    id: "seller-items",
    states: ["error", "success"],
  },
  {
    audiences: ["guest"],
    file: "app/[locale]/(marketplace)/stores/[slug]/page.tsx",
    id: "store-alias",
    manual: storeAliasManual,
    states: ["error"],
  },
  {
    audiences: ["guest", "member", "admin"],
    file: "app/[locale]/admin/seller-review/page.tsx",
    id: "seller-review",
    states: ["error", "success"],
  },
  {
    audiences: ["guest", "member", "admin"],
    file: "app/[locale]/admin/item-review/page.tsx",
    id: "item-review",
    states: ["error", "success"],
  },
  {
    audiences: ["guest", "member", "admin"],
    file: "app/[locale]/admin/auction-submissions/page.tsx",
    id: "auction-submissions",
    states: ["error", "success"],
  },
  {
    audiences: ["guest", "member", "admin"],
    file: "app/[locale]/admin/investigations/page.tsx",
    id: "investigations",
    states: ["error", "empty", "success"],
  },
];

const member = pilotFixtures.member;
const item = `${member}/items/${pilotFixtures.item}`;

export const signOffVisits = [
  { auth: "guest", id: "home", outcome: "ready", path: "", state: "success" },
  {
    auth: "guest",
    id: "home",
    name: "home-lot",
    outcome: "ready",
    path: "?lot=clock",
    state: "success",
  },
  { auth: "guest", id: "auctions", outcome: "ready", path: "/auctions", state: "success" },
  {
    auth: "guest",
    id: "auctions",
    message: ["catalog", "empty"],
    outcome: "text",
    path: "/auctions?category=electronics&subcategory=phones",
    state: "empty",
  },
  {
    auth: "guest",
    id: "auctions",
    message: ["catalog", "invalidPrice"],
    outcome: "text",
    path: "/auctions?price=invalid",
    state: "error",
  },
  {
    auth: "guest",
    id: "auction-detail",
    outcome: "ready",
    path: `/auctions/${pilotFixtures.auction}`,
    state: "success",
  },
  {
    auth: "guest",
    id: "auction-detail",
    outcome: "status",
    path: "/auctions/missing-lot",
    state: "error",
    status: 404,
  },
  { auth: "guest", id: "catalog", outcome: "ready", path: "/catalog", state: "success" },
  {
    auth: "guest",
    id: "catalog",
    message: ["catalog", "invalidPrice"],
    outcome: "text",
    path: "/catalog?price=invalid",
    state: "error",
  },
  {
    auth: "guest",
    id: "listing-policy",
    outcome: "ready",
    path: "/listing-policy",
    state: "success",
  },
  { auth: "guest", id: "sign-in", outcome: "ready", path: "/sign-in", state: "success" },
  { auth: "guest", id: "member-store", outcome: "ready", path: `/${member}`, state: "success" },
  {
    auth: "guest",
    id: "member-store",
    outcome: "status",
    path: "/not_a_member_zz",
    state: "error",
    status: 404,
  },
  { auth: "guest", id: "member-item", outcome: "ready", path: `/${item}`, state: "success" },
  {
    auth: "guest",
    id: "store-edit",
    outcome: "status",
    path: `/${member}/edit`,
    state: "error",
    status: 404,
  },
  {
    auth: "guest",
    id: "store-alias",
    outcome: "status",
    path: "/stores/not-a-store",
    state: "error",
    status: 404,
  },
  {
    auth: "guest",
    id: "profile",
    location: "/sign-in",
    outcome: "redirect",
    path: "/profile",
    state: "error",
  },
  { auth: "member", id: "profile", outcome: "ready", path: "/profile", state: "success" },
  {
    auth: "guest",
    id: "seller-application",
    location: "/sign-in",
    outcome: "redirect",
    path: "/seller-application",
    state: "error",
  },
  {
    auth: "member",
    id: "seller-application",
    outcome: "ready",
    path: "/seller-application",
    state: "success",
  },
  {
    auth: "guest",
    id: "business-verification",
    location: "/sign-in",
    outcome: "redirect",
    path: "/account/business-verification",
    state: "error",
  },
  {
    auth: "member",
    id: "business-verification",
    outcome: "ready",
    path: "/account/business-verification",
    state: "success",
  },
  {
    auth: "guest",
    id: "account-items",
    location: "/sign-in",
    outcome: "redirect",
    path: "/account/items",
    state: "error",
  },
  {
    auth: "member",
    id: "account-items",
    message: ["sellerItems", "empty"],
    outcome: "text",
    path: "/account/items",
    state: "empty",
  },
  {
    auth: "guest",
    id: "account-auctions",
    location: "/sign-in",
    outcome: "redirect",
    path: "/account/auctions",
    state: "error",
  },
  {
    auth: "member",
    id: "account-auctions",
    outcome: "ready",
    path: "/account/auctions",
    state: "success",
  },
  {
    auth: "guest",
    id: "account-order",
    location: "/sign-in",
    outcome: "redirect",
    path: "/account/orders/missing-lot",
    state: "error",
  },
  {
    auth: "member",
    id: "account-order",
    outcome: "status",
    path: "/account/orders/missing-lot",
    state: "error",
    status: 404,
  },
  {
    auth: "guest",
    id: "seller-items",
    location: "/sign-in",
    outcome: "redirect",
    path: "/seller-items",
    state: "error",
  },
  {
    auth: "member",
    id: "seller-items",
    location: "/account/items",
    outcome: "redirect",
    path: "/seller-items",
    state: "success",
  },
  {
    auth: "guest",
    id: "seller-review",
    location: "/sign-in",
    outcome: "redirect",
    path: "/admin/seller-review",
    state: "error",
  },
  {
    auth: "member",
    id: "seller-review",
    outcome: "status",
    path: "/admin/seller-review",
    state: "error",
    status: 404,
  },
  {
    auth: "admin",
    id: "seller-review",
    outcome: "ready",
    path: "/admin/seller-review",
    state: "success",
  },
  {
    auth: "guest",
    id: "item-review",
    location: "/sign-in",
    outcome: "redirect",
    path: "/admin/item-review",
    state: "error",
  },
  {
    auth: "member",
    id: "item-review",
    outcome: "status",
    path: "/admin/item-review",
    state: "error",
    status: 404,
  },
  {
    auth: "admin",
    id: "item-review",
    outcome: "ready",
    path: "/admin/item-review",
    state: "success",
  },
  {
    auth: "guest",
    id: "auction-submissions",
    outcome: "status",
    path: "/admin/auction-submissions",
    state: "error",
    status: 404,
  },
  {
    auth: "member",
    id: "auction-submissions",
    outcome: "status",
    path: "/admin/auction-submissions",
    state: "error",
    status: 404,
  },
  {
    auth: "admin",
    id: "auction-submissions",
    outcome: "ready",
    path: "/admin/auction-submissions",
    state: "success",
  },
  {
    auth: "guest",
    id: "investigations",
    location: "/sign-in",
    outcome: "redirect",
    path: "/admin/investigations",
    state: "error",
  },
  {
    auth: "member",
    id: "investigations",
    outcome: "status",
    path: "/admin/investigations",
    state: "error",
    status: 404,
  },
  {
    auth: "admin",
    id: "investigations",
    message: ["investigation", "empty"],
    outcome: "text",
    path: "/admin/investigations?slug=missing-lot",
    state: "empty",
  },
  {
    auth: "admin",
    id: "investigations",
    message: ["investigation", "save"],
    outcome: "text",
    path: `/admin/investigations?slug=${pilotFixtures.auction}`,
    state: "success",
  },
];

export const signOffChecks = [
  "screenshot",
  "keyboard",
  "focus",
  "mobileNavigation",
  "contrast",
  "reducedMotion",
  "locale",
  "console",
  "hydration",
  "states",
  "audience",
  "cls",
];

export function projectLocales(projectName) {
  return projectName === "desktop-light" ? ["en", "tr"] : ["en"];
}

export function runsHeroMatrix(projectName) {
  return projectName === "desktop-light" || projectName === "desktop-dark";
}

export function routeCoverage(files) {
  const expected = new Set(pageSurfaces.map((surface) => surface.file));
  const actual = new Set(files);
  return {
    extra: [...actual].filter((file) => !expected.has(file)).sort(),
    missing: [...expected].filter((file) => !actual.has(file)).sort(),
  };
}

export function uncoveredSurfaceIds(visits = signOffVisits) {
  const covered = new Set(visits.map((visit) => visit.id));
  return pageSurfaces.filter((surface) => !covered.has(surface.id)).map((surface) => surface.id);
}

export function unknownVisitIds(visits = signOffVisits) {
  const known = new Set(pageSurfaces.map((surface) => surface.id));
  return [...new Set(visits.map((visit) => visit.id).filter((id) => !known.has(id)))];
}

export function screenshotName(visit, locale) {
  const label = visit.name ?? visit.id;
  const auth = visit.auth ? `${visit.auth}-` : "";
  return `${label}-${auth}${visit.state}-${locale}.png`;
}

export function buildSignOffMatrix(surfaces = pageSurfaces) {
  const checks = Object.fromEntries(signOffChecks.map((check) => [check, "required"]));
  return surfaces.map((surface) => ({
    audiences: surface.audiences,
    checks,
    file: surface.file,
    id: surface.id,
    states: surface.states,
  }));
}

export function messageAt(messages, path) {
  return path.reduce((value, key) => value[key], messages);
}

export function parseCssColor(input) {
  const value = String(input).trim().toLowerCase();
  const hex = /^#([0-9a-f]{3,8})$/.exec(value);
  if (hex) return parseHex(hex[1]);
  const rgb =
    /^rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)(?:[,\s/]+([0-9.]+)(%)?)?\s*\)$/.exec(value);
  if (!rgb) throw new Error(`Unsupported color: ${input}`);
  return {
    alpha: rgb[4] === undefined ? 1 : rgb[5] ? Number(rgb[4]) / 100 : Number(rgb[4]),
    b: Number(rgb[3]),
    g: Number(rgb[2]),
    r: Number(rgb[1]),
  };
}

export function contrastRatio(foreground, background) {
  const fg = typeof foreground === "string" ? parseCssColor(foreground) : foreground;
  const bg = typeof background === "string" ? parseCssColor(background) : background;
  const lighter = Math.max(relativeLuminance(fg), relativeLuminance(bg));
  const darker = Math.min(relativeLuminance(fg), relativeLuminance(bg));
  return (lighter + 0.05) / (darker + 0.05);
}

export function compositeOver(foreground, background, alpha = foreground.alpha ?? 1) {
  const mix = (front, back) => Math.round(front * alpha + back * (1 - alpha));
  return {
    alpha: 1,
    b: mix(foreground.b, background.b),
    g: mix(foreground.g, background.g),
    r: mix(foreground.r, background.r),
  };
}

export function requiredContrast({ fontSizePx, fontWeight }) {
  const large = fontSizePx >= 24 || (fontWeight >= 700 && fontSizePx >= 18.66);
  return large ? 3 : 4.5;
}

export function rectanglesOverlap(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function boxesOverlap(a, b, slack = 1) {
  const inset = (box) => ({
    height: Math.max(0, box.height - slack * 2),
    width: Math.max(0, box.width - slack * 2),
    x: box.x + slack,
    y: box.y + slack,
  });
  const left = inset(a);
  const right = inset(b);
  if (left.width === 0 || left.height === 0 || right.width === 0 || right.height === 0)
    return false;
  return rectanglesOverlap(left, right);
}

export function contentFitsFrame(content, frame, tolerance = 1) {
  return (
    content.x >= frame.x - tolerance &&
    content.y >= frame.y - tolerance &&
    content.x + content.width <= frame.x + frame.width + tolerance &&
    content.y + content.height <= frame.y + frame.height + tolerance
  );
}

export function coversFrame(image, frame) {
  return image.width >= frame.width - 1 && image.height >= frame.height - 1;
}

export function luminanceVariance(pixels) {
  if (!pixels.length) return Number.POSITIVE_INFINITY;
  const values = pixels.map((pixel) => relativeLuminance(pixel));
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  return values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
}

export function patchIsBusy(pixels, threshold = 0.05) {
  return luminanceVariance(pixels) > threshold;
}

export function transitionsAreInstant(value) {
  return value.split(",").every((part) => part.trim() === "0s");
}

export function comparePerformance(measurement, budgets = performanceBudgets) {
  const cls = measurement.cls;
  if (!Number.isFinite(cls) || cls < 0 || cls > budgets.clsFail) {
    return { clsStatus: "fail", withinFailBudget: false };
  }
  if (cls > budgets.clsReview) return { clsStatus: "review", withinFailBudget: true };
  return { clsStatus: "pass", withinFailBudget: true };
}

export function isHydrationError(message) {
  return /hydration|did not match|server rendered html/i.test(message);
}

export function consoleProblems(messages) {
  const relevant = messages.filter((message) => !isIgnoredConsoleError(message));
  return {
    errors: relevant.filter((message) => !isHydrationError(message)),
    hydration: relevant.filter((message) => isHydrationError(message)),
  };
}

function isIgnoredConsoleError(message) {
  return /favicon|Download the React DevTools/i.test(message);
}

function parseHex(raw) {
  const digits =
    raw.length <= 4
      ? raw
          .slice(0, 3)
          .split("")
          .map((digit) => digit + digit)
      : [raw.slice(0, 2), raw.slice(2, 4), raw.slice(4, 6)];
  const alpha =
    raw.length === 4
      ? Number.parseInt(raw[3] + raw[3], 16) / 255
      : raw.length === 8
        ? Number.parseInt(raw.slice(6, 8), 16) / 255
        : 1;
  return {
    alpha,
    b: Number.parseInt(digits[2], 16),
    g: Number.parseInt(digits[1], 16),
    r: Number.parseInt(digits[0], 16),
  };
}

function relativeLuminance({ r, g, b }) {
  const channel = (value) => {
    const srgb = value / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
