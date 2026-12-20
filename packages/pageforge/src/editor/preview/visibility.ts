import type { PageForgeDevice, PageForgeSectionNode } from "@internal/types/page";

type Visibility = PageForgeSectionNode["visibility"];

// Fixed editor devices are filtered by the readers. The saved preview and visitor
// page use the viewport, including after a resize, without reading window on render.
export function visibilityClasses(device: PageForgeDevice | undefined, visibility: Visibility) {
  if (device || !visibility) return "";
  return [
    visibility.phone === false && "max-md:hidden",
    visibility.tablet === false && "md:max-lg:hidden",
    visibility.desktop === false && "lg:hidden",
  ]
    .filter(Boolean)
    .join(" ");
}

export function rowVisibility(
  placements: readonly { visible: boolean; visibility?: Visibility }[],
) {
  const shown = (device: PageForgeDevice) =>
    placements.some((placement) => placement.visible && placement.visibility?.[device] !== false);
  return { desktop: shown("desktop"), phone: shown("phone"), tablet: shown("tablet") };
}
