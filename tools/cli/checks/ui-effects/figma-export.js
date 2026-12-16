// Read-only Figma Plugin API script. Run it with the Figma `use_figma` tool, not with Node.
// Print it with the node IDs filled in: node tools/cli/checks/ui-effects.ts --figma-script
// For --design-library, replace only returned targets, including those without effects.
// biome-ignore lint/correctness/noUnusedVariables: --figma-script appends the call.
async function exportEffects(ids, pageId) {
  let targets = ids;
  if (pageId) {
    const page = await figma.getNodeByIdAsync(pageId);
    if (page?.type !== "PAGE") throw new Error("Missing Figma effects page");
    await page.loadAsync();
    figma.skipInvisibleInstanceChildren = false;
    const masters = page.findAllWithCriteria({ types: ["COMPONENT", "COMPONENT_SET"] });
    const onPage = new Set(masters.map((node) => node.id));
    targets = ids.filter((id) => onPage.has(id));
    if (!targets.length) throw new Error("No mapped masters on this page");
  }
  const styleNames = new Map();
  async function styleName(id) {
    if (!id || typeof id !== "string") return "";
    if (!styleNames.has(id)) styleNames.set(id, (await figma.getStyleByIdAsync(id))?.name ?? "");
    return styleNames.get(id);
  }
  const nodes = {};
  for (const id of targets) {
    const root = await figma.getNodeByIdAsync(id);
    if (!root) {
      nodes[id] = ["missing"];
      continue;
    }
    const sizes = new Set();
    const flags = new Set();
    for (const node of "findAll" in root ? [root, ...root.findAll(() => true)] : [root]) {
      await collectEffects(node, sizes, flags, styleName);
      collectFills(node, flags);
      await collectMotion(node, flags);
    }
    const customShadow = sizes.delete("custom");
    if (sizes.size) flags.add(`s:${[...sizes].sort().join(",")}`);
    else if (customShadow) flags.add("s:custom");
    if (flags.size) nodes[id] = [...flags].sort();
  }
  return { count: Object.keys(nodes).length, nodes, targets };
}

async function collectEffects(node, sizes, flags, styleName) {
  const effectFlags = { BACKGROUND_BLUR: "b", INNER_SHADOW: "i", LAYER_BLUR: "l" };
  if ("effects" in node && node.visible !== false) {
    const effects = node.effects.filter((effect) => effect.visible !== false);
    const size = /^shadow\/(xs|sm|md|lg|xl)$/.exec(await styleName(node.effectStyleId))?.[1];
    for (const effect of effects) {
      if (effect.type === "DROP_SHADOW") {
        if (size) sizes.add(size);
        else sizes.add("custom");
      } else if (effectFlags[effect.type]) flags.add(effectFlags[effect.type]);
      else if (effect.type.includes("SHADER")) flags.add("shader");
    }
  }
}
function collectFills(node, flags) {
  if ("fills" in node && Array.isArray(node.fills)) {
    for (const fill of node.fills) {
      if (fill.visible === false) continue;
      if (fill.type.startsWith("GRADIENT")) flags.add("g");
      if (fill.type.includes("SHADER")) flags.add("shader");
    }
  }
}
async function collectMotion(node, flags) {
  if (node.animations && Object.keys(node.animations).length) flags.add("m");
  if ("getInteractionsAsync" in node) {
    const actions = (await node.getInteractionsAsync()).flatMap((i) => i.actions ?? []);
    if (actions.some((action) => action.transition)) flags.add("m");
  } else if ("reactions" in node) {
    const actions = node.reactions.flatMap((reaction) => reaction.actions ?? [reaction.action]);
    if (actions.some((action) => action?.transition)) flags.add("m");
  }
}
