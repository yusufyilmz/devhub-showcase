import { z } from "zod";

// Top-level paths the platform owns. A public handle cannot take any of them.
// Single source for the Zod schema and the database constraint (see the migration
// 20261204090000_reserved_handles.sql). The migration test fails if they drift.
export const reservedUsernames = [
  "account",
  "admin",
  "api",
  "auth",
  "cv",
  "en",
  "edit",
  "fonts",
  "login",
  "logout",
  "new",
  "p",
  "portfolios",
  "reviews",
  "s",
  "settings",
  "studio",
  "tr",
  "www",
] as const;

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3)
  .max(50)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens")
  .refine(
    (value) => !reservedUsernames.includes(value as (typeof reservedUsernames)[number]),
    "This username is reserved",
  );
/** New profiles start with a `cv-<uuid>` placeholder until the owner claims a public username. */
export const isPlaceholderUsername = (username: string) =>
  /^cv-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(username);
export const cvPath = (username: string) => `/${encodeURIComponent(username)}`;
export const editCvPath = (username: string) => `${cvPath(username)}/edit`;
