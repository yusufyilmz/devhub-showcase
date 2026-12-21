import { NextResponse } from "next/server";

import { requireConfirmedUser } from "@mydevstudio/services/auth";
import { createClient } from "@mydevstudio/services/auth/server";

import { env } from "@/env";

export async function calendarSession() {
  const client = await createClient(env);
  const user = await requireConfirmedUser(client).catch(() => null);
  return { user };
}

export function calendarJson(value: unknown, status = 200) {
  return NextResponse.json(value, { headers: { "Cache-Control": "private, no-store" }, status });
}
