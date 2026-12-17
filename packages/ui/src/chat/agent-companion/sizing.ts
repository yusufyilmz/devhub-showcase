export const compactLauncherSize = 60;
export const minLauncherSize = 48;
export const maxLauncherSize = 208;
export const launcherZoomStep = 16;

export function clampLauncherSize(size: number) {
  return Math.min(maxLauncherSize, Math.max(minLauncherSize, Math.round(size)));
}
