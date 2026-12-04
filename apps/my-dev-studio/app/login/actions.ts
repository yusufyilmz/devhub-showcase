"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { googleAuthOrigin } from "@shared/auth/oauth";

import { env } from "@/env";
import { authHandlers } from "@/services/admin/get-auth-handlers";

const failure = "/login?error=google_failed";

export async function signInWithGoogle() {
  const request = await headers();
  const requestOrigin = request.get("origin");
  const host = request.get("x-forwarded-host") ?? request.get("host");
  const origin = googleAuthOrigin(requestOrigin ?? "");

  if (
    !origin ||
    new URL(origin).host !== host ||
    (env.GOOGLE_AUTH_ORIGIN && googleAuthOrigin() !== origin)
  ) {
    redirect(failure);
  }

  const provider = await authHandlers.startGoogle(origin).catch(() => failure);
  redirect(provider);
}
