import { createHmac, timingSafeEqual } from "node:crypto";

import { z } from "zod";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { pageForgeAssistantProposal } from "./assistant-contract";

const envelope = z.strictObject({
  expires: z.number().int().positive(),
  owner: pageForgeIdSchema,
  proposal: pageForgeAssistantProposal,
  requestId: pageForgeIdSchema,
});
type Ticket = z.input<typeof envelope>;

function sign(payload: string, key: string) {
  return createHmac("sha256", key).update("pageforge-proposal-v1.").update(payload).digest();
}

export function sealPageForgeProposal(value: Ticket, key: string) {
  const payload = Buffer.from(JSON.stringify(envelope.parse(value))).toString("base64url");
  return `${payload}.${sign(payload, key).toString("base64url")}`;
}

export function readPageForgeProposal(
  ticket: string,
  owner: string,
  key: string,
  now = Date.now(),
) {
  const [payload, token, extra] = ticket.split(".");
  if (!payload || !token || extra !== undefined || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const signature = Buffer.from(token, "base64url");
  if (!timingSafeEqual(signature, sign(payload, key))) return null;
  const result = envelope.parse(JSON.parse(Buffer.from(payload, "base64url").toString("utf8")));
  return result.owner === owner && result.expires > now ? result : null;
}
