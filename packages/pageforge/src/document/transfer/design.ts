import {
  type PageForgePageDraft,
  type PageForgeSectionNode,
  pageForgePageDraftSchema,
} from "@internal/types/page";

const labels = new Set([
  "caption",
  "eyebrow",
  "heading",
  "label",
  "name",
  "question",
  "title",
  "value",
]);
const copy = new Set(["answer", "body", "description", "meta", "supportingText"]);

function configurationField(key: string, value: unknown, anchors: Map<string, string>) {
  if (typeof value !== "string") return value;
  if (labels.has(key)) return "Placeholder";
  if (copy.has(key)) return "";
  if (key === "url") return "https://example.com/";
  if (key === "anchor") {
    const anchor = anchors.get(value) ?? `section-${anchors.size + 1}`;
    anchors.set(value, anchor);
    return anchor;
  }
  return value;
}

// A media block needs a real owned asset. Keep its position and local link
// target as a text placeholder until the importing owner supplies an image.
function portableBlock(value: unknown, content: boolean) {
  if (!value || typeof value !== "object" || !("kind" in value)) return value;
  if (value.kind === "widget") throw new RangeError("Cannot transfer a collection widget");
  if (value.kind !== "media" && (content || value.kind !== "video")) return value;
  const { id, enabled, minHeight, theme, visibility } = value as Extract<
    PageForgeSectionNode,
    { kind: "media" | "video" }
  >;
  return { body: "", enabled, id, kind: "text", minHeight, theme, visibility };
}

function portableContent(
  key: string,
  value: unknown,
  content: boolean,
  anchors: Map<string, string>,
) {
  if (["binding", "titleSource", "cover", "media", "poster", "backgroundAssetId"].includes(key))
    return undefined;
  if (key === "images") return [];
  if (!content) {
    if (key === "inquiry") return {};
    // Drop the whole list before the replacer sees its numeric item keys.
    if (["seo", "preset", "pageType", "sectionType", "details"].includes(key)) return undefined;
    // Header accent is authored text. Card accent is an enum that controls a border.
    if (key === "header" && value && typeof value === "object" && "accent" in value)
      return { ...value, accent: "Placeholder" };
    if (typeof value === "string") return configurationField(key, value, anchors);
  }
  return portableBlock(value, content);
}

/** Run only on a validated draft. Layout and content have separate ID namespaces. */
export function transferDesign(
  page: PageForgePageDraft,
  pageIds: Map<string, string>,
  allocate: () => string,
  content: boolean,
  media: "omit" | "png" | "same-site" = "omit",
) {
  const layout = new Map<string, string>();
  const nodes = new Map<string, string>();
  const anchors = new Map<string, string>();
  function mapped(ids: Map<string, string>, value: string) {
    const next = ids.get(value) ?? allocate();
    ids.set(value, next);
    return next;
  }
  const document = JSON.parse(
    JSON.stringify(page.document, (key, value) => {
      if (key === "id" || key === "pinSlotId") return mapped(layout, value);
      if (key === "sectionId") return mapped(nodes, value);
      if (!content && (key === "seo" || key === "pageType")) return undefined;
      if (media === "omit" && key === "backgroundAssetId") return undefined;
      // Bundles carry PNG posters only. Video and its treatment belong to the source site.
      if (
        media !== "same-site" &&
        ["backgroundMotion", "backgroundCrop", "backgroundPosition", "backgroundOverlay"].includes(
          key,
        )
      )
        return undefined;
      return value;
    }),
  );
  const sections = JSON.parse(
    JSON.stringify(page.sections, (key, value) => {
      if (key === "id" || key === "nodeId") return mapped(nodes, value);
      if (key === "anchor" && typeof value === "string" && value.startsWith("section-")) {
        const id = nodes.get(value.slice(8));
        if (id) return `section-${id}`;
      }
      if (key === "pageId") {
        const target = pageIds.get(value);
        if (!target) throw new RangeError("Missing linked page");
        return target;
      }
      if (key === "collectionId") throw new RangeError("Cannot transfer a collection widget");
      return media === "omit" ? portableContent(key, value, content, anchors) : value;
    }),
  );
  return pageForgePageDraftSchema.parse({ document, sections });
}
