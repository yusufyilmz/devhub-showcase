/**
 * Sample pictures drawn for the starter designs. A new site gets its own copy of each one, so
 * the owner can replace, approve or delete it like any other image.
 */
function artwork(number: number, file: string, label: string) {
  return { file, id: `50000000-0000-4000-8000-${String(number).padStart(12, "0")}`, label };
}

export const starterArtwork = {
  oliveDish: artwork(2, "olive-dish.webp", "Sample dish"),
  oliveHearth: artwork(3, "olive-hearth.webp", "Sample hearth"),
  oliveTable: artwork(1, "olive-table.webp", "Sample table"),
  portfolioApp: artwork(11, "portfolio-app.webp", "Sample app project"),
  portfolioDashboard: artwork(13, "portfolio-dashboard.webp", "Sample web project"),
  portfolioIdentity: artwork(14, "portfolio-identity.webp", "Sample identity project"),
  portfolioPosters: artwork(12, "portfolio-posters.webp", "Sample poster project"),
} as const;

export type StarterArtwork = ReturnType<typeof artwork>;

/** Every sample picture, for the renderer's list of images a page may show. */
export const starterArtworkIds: readonly string[] = Object.values(starterArtwork).map(
  ({ id }) => id,
);

export function findStarterArtwork(id: string): StarterArtwork | undefined {
  return Object.values(starterArtwork).find((art) => art.id === id);
}

/** The picture's public address in Studio and Storybook. */
export function starterArtworkUrl(id: string) {
  const art = findStarterArtwork(id);
  return art ? `/artwork/starters/${art.file}` : "";
}
