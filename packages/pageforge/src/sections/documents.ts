import {
  type PageForgeSectionDraft,
  type PageForgeSectionTheme,
  pageForgeSectionCompositionSchema,
  pageForgeSectionDraftSchema,
  pageForgeSectionLimits,
  pageForgeSectionThemeSchema,
} from "@internal/types/page";

export function createSection(id: string, name?: string): PageForgeSectionDraft {
  return pageForgeSectionDraftSchema.parse({
    document: {
      content: [],
      kind: "composition",
      schemaVersion: 2,
      ...(name === undefined ? {} : { name }),
    },
    id,
  });
}

/** Read the original v2 Services proof without changing the saved v1 document reader. */
export function importServicesComposition(input: unknown): PageForgeSectionDraft {
  const { id, document } = pageForgeSectionCompositionSchema.parse(input);
  return pageForgeSectionDraftSchema.parse({ document: { ...document, kind: "composition" }, id });
}

export function readSection(json: string): PageForgeSectionDraft {
  if (
    json.length > pageForgeSectionLimits.bytes ||
    new TextEncoder().encode(json).length > pageForgeSectionLimits.bytes
  )
    throw new RangeError("Section exceeds page byte limit");
  const value = JSON.parse(json);
  return value?.document?.kind === "list"
    ? importServicesComposition(value)
    : pageForgeSectionDraftSchema.parse(value);
}

export function serializeSection(section: PageForgeSectionDraft): string {
  return JSON.stringify(pageForgeSectionDraftSchema.parse(section));
}

/** Pass scopes from the site down to the local override. Missing properties inherit. */
export function resolveSectionTheme(
  ...scopes: (PageForgeSectionTheme | undefined)[]
): PageForgeSectionTheme {
  const result: PageForgeSectionTheme = {};
  for (const scope of scopes) {
    if (!scope) continue;
    for (const [key, value] of Object.entries(pageForgeSectionThemeSchema.parse(scope))) {
      if (value !== undefined) Object.assign(result, { [key]: value });
    }
  }
  return result;
}
