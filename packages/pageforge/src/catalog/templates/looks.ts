import { z } from "zod";

/**
 * Looks are the closed set of colour choices offered when a site is made from a starter.
 * Each look is stored as the site's appearance brand, so the server validates it with the
 * same schema as the theme controls.
 */
export const pageForgeLooks = [
  { brand: "copper", id: "warm" },
  { brand: "green", id: "fresh" },
  { brand: "aqua", id: "calm" },
  { brand: "violet", id: "violet" },
  { brand: "graphite", id: "mono" },
] as const;

export type PageForgeLookId = (typeof pageForgeLooks)[number]["id"];
export type PageForgeLookBrand = (typeof pageForgeLooks)[number]["brand"];

const lookIds = pageForgeLooks.map(({ id }) => id) as [PageForgeLookId, ...PageForgeLookId[]];

export const pageForgeLookSchema = z.enum(lookIds);

export function pageForgeLookAppearance(id: PageForgeLookId) {
  const look = pageForgeLooks.find((entry) => entry.id === id);
  return look ? { brand: look.brand } : undefined;
}
