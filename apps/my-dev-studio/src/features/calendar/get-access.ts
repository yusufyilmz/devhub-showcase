import { NextResponse } from "next/server";

import { requireConfirmedUser } from "@shared/auth";
import { createClient } from "@shared/auth/server";

export async function calendarSession() {
  const client = await createClient();
  const user = await requireConfirmedUser(client).catch(() => null);
  return { user };
}

export function calendarJson(value: unknown, status = 200) {
  return NextResponse.json(value, { headers: { "Cache-Control": "private, no-store" }, status });
}
