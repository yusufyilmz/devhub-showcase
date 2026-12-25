import { type PageForgeStarter, pageForgeStarters } from "./templates";

/**
 * Keywords that point a description at a starter. The match is deterministic: no model
 * is called, and a starter with no matching word is never suggested.
 */
const keywords: Readonly<Record<string, readonly string[]>> = {
  "editorial-portfolio": [
    "editorial",
    "case",
    "writing",
    "writer",
    "yazar",
    "essay",
    "blog",
    "article",
    "makale",
  ],
  emlakci: [
    "emlak",
    "emlakçı",
    "property",
    "estate",
    "realtor",
    "apartment",
    "daire",
    "kiralık",
    "rent",
    "house",
    "listing",
    "ilan",
    "ev",
  ],
  "fan-page": [
    "fan",
    "fans",
    "fanpage",
    "club",
    "takım",
    "supporters",
    "taraftar",
    "community",
    "topluluk",
    "team",
  ],
  "local-service": [
    "service",
    "services",
    "hizmet",
    "hizmetler",
    "repair",
    "repairs",
    "tamir",
    "tamirci",
    "plumber",
    "plumbing",
    "tesisat",
    "tesisatçı",
    "handyman",
    "usta",
    "electrician",
    "elektrikçi",
    "painter",
    "boyacı",
    "cleaning",
    "temizlik",
    "clinic",
    "klinik",
    "local",
    "business",
    "işletme",
  ],
  "photo-gallery": [
    "photo",
    "photos",
    "photography",
    "fotoğraf",
    "gallery",
    "galeri",
    "camera",
    "kamera",
    "photographer",
    "fotoğrafçı",
    "pictures",
    "images",
  ],
  portfolio: [
    "portfolio",
    "portfolyo",
    "work",
    "işler",
    "design",
    "designer",
    "tasarım",
    "developer",
    "engineer",
    "cv",
    "resume",
    "özgeçmiş",
    "freelance",
    "creative",
  ],
  "product-launch": [
    "product",
    "ürün",
    "launch",
    "lansman",
    "saas",
    "app",
    "software",
    "startup",
    "pricing",
    "landing",
    "waitlist",
  ],
  "restaurant-menu": [
    "restaurant",
    "restoran",
    "menu",
    "menü",
    "cafe",
    "kafe",
    "food",
    "yemek",
    "dining",
    "bistro",
    "kitchen",
    "mutfak",
    "bakery",
    "pizza",
    "lunch",
    "dinner",
    "booking",
    "reservation",
    "rezervasyon",
    "chef",
    "eatery",
  ],
  "service-event": [
    "service",
    "services",
    "hizmet",
    "hizmetler",
    "event",
    "events",
    "etkinlik",
    "workshop",
    "atölye",
    "planning",
    "planlama",
    "facilitation",
    "meeting",
    "organizasyon",
    "party",
    "wedding",
    "düğün",
  ],
  showroom: [
    "showroom",
    "shop",
    "store",
    "mağaza",
    "products",
    "ürünler",
    "pottery",
    "seramik",
    "objects",
    "boutique",
    "collection",
    "koleksiyon",
    "craft",
  ],
  "studio-starter": ["studio", "stüdyo", "agency", "ajans"],
  trainer: [
    "trainer",
    "antrenör",
    "fitness",
    "gym",
    "spor",
    "coach",
    "coaching",
    "training",
    "personal",
    "workout",
    "yoga",
    "pilates",
  ],
};

function tokens(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

function matches(token: string, keyword: string) {
  return token === keyword || (keyword.length >= 4 && token.startsWith(keyword));
}

function score(starter: PageForgeStarter, words: readonly string[]) {
  const labelWords = tokens(starter.label);
  const terms = [...(keywords[starter.id] ?? []), ...labelWords];
  return new Set(terms.filter((term) => words.some((word) => matches(word, term)))).size;
}

/**
 * Ranks starters by how many of their keywords the text contains. Ties keep catalog order.
 */
export function suggestStarters(
  text: string,
  starters: readonly PageForgeStarter[] = pageForgeStarters,
  limit = 3,
): PageForgeStarter[] {
  const words = tokens(text);
  if (!words.length) return [];
  return starters
    .map((starter) => ({ score: score(starter, words), starter }))
    .filter(({ score: points }) => points > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ starter }) => starter);
}
