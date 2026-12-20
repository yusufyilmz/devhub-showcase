import figma from "figma";

export const mediaTemplate = {
  id: "mydevstudio-v2-media",
  render(instance: figma.InstanceHandle) {
    const type = instance.getEnum("type", { image: "image", social: "social", video: "video" });
    const hover = instance.getPropertyValue("state") === "cover-hover";
    const caption = instance.getBoolean("Show caption") ? instance.getString("Caption") : undefined;
    const showDetails = type === "image" && instance.getBoolean("Show details");
    const details = showDetails
      ? {
          description: instance.getString("Description"),
          label: instance.getString("Category"),
          link: instance.getBoolean("Show link")
            ? { href: "/portfolio", label: instance.getString("Link label") }
            : undefined,
          title: instance.getString("Heading"),
        }
      : undefined;
    const source =
      type === "image"
        ? showDetails
          ? 'imageUrl="/examples/orbit-brand.svg"'
          : 'imageUrl="/examples/atlas-interface.svg"'
        : type === "video"
          ? 'youtubeId="dQw4w9WgXcQ"'
          : 'sourceUrl="https://www.instagram.com/p/ABC123/"';
    return {
      example: figma.code`<Media title="Example project" ${source}${figma.helpers.react.renderProp("data-state", hover ? "cover-hover" : undefined)}${figma.helpers.react.renderProp("caption", caption)}${details ? figma.code` details={${JSON.stringify(details)}}` : undefined} />`,
      imports: ['import { Media } from "@mydevstudio/ui/media";'],
      metadata: { nestable: true },
    };
  },
};
