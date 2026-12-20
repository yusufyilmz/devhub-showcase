/** Native Storybook design parameter for a master, variant, or reference frame. */
export function figmaDesign(node: `${number}:${number}`) {
  return {
    type: "figma",
    url: `https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=${node.replace(":", "-")}`,
  } as const;
}
