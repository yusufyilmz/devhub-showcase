// Emit a read-only Figma Plugin API script for the connected mydevstudio file.
// See design-library.md for page selection, bounded extraction and motion checks.
import { parseArgs } from "node:util";

function captureStyles(layer) {
  const values = {};
  const fields = [
    "name",
    "type",
    "id",
    "visible",
    "opacity",
    "blendMode",
    "isMask",
    "maskType",
    "clipsContent",
    "itemReverseZIndex",
    "strokesIncludedInLayout",
    "x",
    "y",
    "width",
    "height",
    "rotation",
    "relativeTransform",
    "constraints",
    "minWidth",
    "maxWidth",
    "minHeight",
    "maxHeight",
    "layoutMode",
    "layoutWrap",
    "layoutSizingHorizontal",
    "layoutSizingVertical",
    "layoutPositioning",
    "layoutAlign",
    "layoutGrow",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "itemSpacing",
    "counterAxisSpacing",
    "primaryAxisAlignItems",
    "counterAxisAlignItems",
    "primaryAxisSizingMode",
    "counterAxisSizingMode",
    "cornerRadius",
    "cornerSmoothing",
    "topLeftRadius",
    "topRightRadius",
    "bottomLeftRadius",
    "bottomRightRadius",
    "fills",
    "fillStyleId",
    "strokes",
    "strokeStyleId",
    "strokeAlign",
    "strokeWeight",
    "strokeCap",
    "strokeTopWeight",
    "strokeBottomWeight",
    "strokeLeftWeight",
    "strokeRightWeight",
    "dashPattern",
    "effects",
    "effectStyleId",
    "boundVariables",
    "explicitVariableModes",
    "resolvedVariableModes",
    "textStyleId",
    "textAlignHorizontal",
    "textAlignVertical",
    "textAutoResize",
    "variantProperties",
    "componentPropertyReferences",
    "componentProperties",
  ];
  for (const key of fields) {
    if (key in layer && typeof layer[key] !== "symbol") values[key] = layer[key];
  }
  if (layer.type === "TEXT") {
    values.runs = layer
      .getStyledTextSegments([
        "fontName",
        "fontWeight",
        "fontSize",
        "lineHeight",
        "letterSpacing",
        "textCase",
        "textDecoration",
        "fills",
        "textStyleId",
      ])
      .map(({ characters: _, ...style }) => style);
  }
  return values;
}

function countStyles(stats, n) {
  stats.layers++;
  if (n.boundVariables && Object.keys(n.boundVariables).length) stats.bound++;
  const fx = (n.effects || []).filter((effect) => effect.visible !== false);
  if (fx.length) stats.styled++;
  if (fx.some((effect) => effect.type.endsWith("SHADOW"))) stats.shadows++;
  if (fx.some((effect) => effect.type.endsWith("BLUR"))) stats.blurs++;
  if (
    Array.isArray(n.fills) &&
    n.fills.some((p) => p.visible !== false && p.type.startsWith("GRADIENT"))
  )
    stats.gradients++;
}

async function inspectLayer(figma, n, { tokens, effects }) {
  const record = captureStyles(n);
  record.parentId = n.parent?.id;
  record.unavailable = [];
  for (const field of ["animations", "manualKeyframeTracks", "timelines"]) {
    if (n[field] == null) record.unavailable.push(field);
    else record[field] = n[field];
  }
  if ("getInteractionsAsync" in n) record.interactions = await n.getInteractionsAsync();
  else record.unavailable.push("interactions");
  if (n.type === "INSTANCE") record.masterId = (await n.getMainComponentAsync())?.id;
  if (n.effectStyleId && !effects[n.effectStyleId]) {
    const style = await figma.getStyleByIdAsync(n.effectStyleId);
    if (style) effects[style.id] = style.name;
  }
  for (const binding of Object.values(n.boundVariables || {}).flat()) {
    if (binding.type !== "VARIABLE_ALIAS" || tokens[binding.id]) continue;
    const token = await figma.variables.getVariableByIdAsync(binding.id);
    if (token)
      tokens[token.id] = { code: token.codeSyntax, name: token.name, values: token.valuesByMode };
  }
  return record;
}

async function readFamily(figma, section, family, { variantId, details, start, count }, refs) {
  const variants = (family.type === "COMPONENT_SET" ? family.children : [family]).filter(
    (n) => n.type === "COMPONENT" && (!variantId || n.id === variantId),
  );
  if (!variants.length) return null;
  const stats = {
    blurs: 0,
    bound: 0,
    category: section.name,
    gradients: 0,
    id: family.id,
    layers: 0,
    name: family.name.replace(/^MyDevStudio \/ /, ""),
    shadows: 0,
    styled: 0,
    variants: variants.length,
  };
  if (refs.includeEffects) stats.effectLayers = [];
  if (details) {
    stats.properties = family.componentPropertyDefinitions;
    stats.masters = [];
  }
  for (const variant of variants) {
    const records = [];
    const layers = [variant, ...variant.findAll(() => true)];
    for (const [index, n] of layers.entries()) {
      countStyles(stats, n);
      if (index < start || index >= start + count) continue;
      if (refs.includeEffects && n.effects?.length) {
        stats.effectLayers.push({
          effects: n.effects,
          layer: n.id,
          name: n.name,
          variant: variant.id,
        });
      }
      if (details) records.push(await inspectLayer(figma, n, refs));
    }
    if (details) {
      stats.masters.push({ id: variant.id, layerCount: layers.length, layers: records, start });
    }
  }
  return stats;
}

async function readLibrary(figma, options) {
  const page = await figma.getNodeByIdAsync(options.page);
  if (page?.type !== "PAGE") throw new Error("No matching Figma page.");
  await page.loadAsync();
  figma.skipInvisibleInstanceChildren = false;
  const categories = page.children.filter(
    (n) => !options.category || n.name === options.category || options.category === "*",
  );
  const families = [];
  const refs = { effects: {}, includeEffects: options.includeEffects, tokens: {} };
  for (const section of categories) {
    const types = ["COMPONENT_SET", "COMPONENT"];
    const nodes = types.includes(section.type)
      ? [section]
      : (section.findAllWithCriteria?.({ types }) ?? []);
    for (const node of nodes) {
      if (
        node.parent?.type === "COMPONENT_SET" ||
        (options.familyId && options.familyId !== node.id)
      )
        continue;
      const family = await readFamily(figma, section, node, options, refs);
      if (family) families.push(family);
    }
  }
  if (!families.length) throw new Error(`No matching component masters on ${page.name}`);
  return options.details ? { families, page: page.id, ...refs } : families;
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    effects: { type: "boolean" },
    full: { type: "boolean" },
    layers: { type: "string" },
    page: { default: "1174:1041", type: "string" },
  },
});
if (values.layers !== undefined && !/^\d+:[1-9]\d*$/.test(values.layers))
  throw new Error("Use --layers start:count with a zero-based offset and positive count.");
const [start, count] = values.layers?.split(":").map(Number) ?? [0, Number.MAX_SAFE_INTEGER];
const [category, familyId, variantId] = positionals;
const options = {
  category,
  count,
  details: values.full || (!values.effects && Boolean(familyId || values.layers)),
  familyId,
  includeEffects: Boolean(values.effects),
  page: values.page,
  start,
  variantId,
};
const helpers = [captureStyles, countStyles, inspectLayer, readFamily, readLibrary].join("\n");
process.stdout.write(`${helpers}\nreturn await readLibrary(figma, ${JSON.stringify(options)});\n`);
