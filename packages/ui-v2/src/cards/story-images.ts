/** Flat landscape artwork for card stories, so no photo has to be fetched. */
function scene(sky: string, hill: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="${sky}"/><path d="M0 135 75 55l48 48 47-28 90 58 60-45v92H0Z" fill="${hill}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const cardStoryImages = {
  evening: scene("darkslateblue", "midnightblue"),
  morning: scene("lightblue", "steelblue"),
  noon: scene("lightcyan", "teal"),
};
