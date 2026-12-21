"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import { googleAuthOrigin } from "@mydevstudio/services/auth/oauth";

import { authHandlers } from "@/features/auth/services/get-auth-handlers";

import { env } from "../../../env";
import {
  pageForgeCreationReturn,
  pageForgeReturnCookie,
} from "../../../features/pageforge/access/creation-return";

const failure = "/login?error=google_failed";

export async function signInWithGoogle(next?: string) {
  const request = await headers();
  const requestOrigin = request.get("origin");
  const host = request.get("x-forwarded-host") ?? request.get("host");
  const origin = googleAuthOrigin(requestOrigin ?? "");

  if (
    !origin ||
    new URL(origin).host !== host ||
    (env.GOOGLE_AUTH_ORIGIN && googleAuthOrigin(env.GOOGLE_AUTH_ORIGIN) !== origin)
  ) {
    redirect(failure);
  }

  const provider = await authHandlers.startGoogle(origin).catch(() => failure);
  const resume = pageForgeCreationReturn(next);
  const jar = await cookies();
  if (resume) {
    jar.set(pageForgeReturnCookie, resume, {
      httpOnly: true,
      maxAge: 600,
      path: "/",
      sameSite: "lax",
      secure: new URL(origin).protocol === "https:",
    });
  } else {
    jar.delete(pageForgeReturnCookie);
  }
  redirect(provider);
}
