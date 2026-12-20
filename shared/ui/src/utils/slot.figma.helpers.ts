import type figma from "figma";

// getSlot() can contain a SLOT marker even when there is no renderable child.
// The shallow layer list also contains plain text and unconnected instances.
export function slotLayers(instance: figma.InstanceHandle, name: string): figma.LayerHandle[] {
  const members = instance.children.filter((child) => child.__containingSlotName__ === name);
  return members.length ? members : (instance.getSlot(name)?.connectedInstances ?? []);
}

type Renderer = (child: figma.InstanceHandle) => figma.ResultSection[];

export function renderLayers(
  layers: figma.LayerHandle[],
  render: Renderer = (child) => child.executeTemplate().example,
): figma.ResultSection[] {
  return layers.flatMap((layer): figma.ResultSection[] => {
    if (layer.type === "INSTANCE") return render(layer);
    if (layer.type === "ERROR") return layer.executeTemplate().example;
    return [{ code: `<p>{${JSON.stringify(layer.textContent)}}</p>`, type: "CODE" }];
  });
}
