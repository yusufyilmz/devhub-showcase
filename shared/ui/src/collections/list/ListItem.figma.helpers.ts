import figma from "figma";

export const listItemTemplate = {
  id: "mydevstudio-v2-list-item",
  render(instance: figma.InstanceHandle) {
    const label = instance.getString("Label");

    return {
      example: figma.code`<ListItem>{${JSON.stringify(label)}}</ListItem>`,
      imports: ['import { ListItem } from "@mydevstudio/ui/list-item";'],
    };
  },
};
