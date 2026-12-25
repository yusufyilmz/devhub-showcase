import { cookies } from "next/headers";

import { appConfig } from "@/config/index";
import { env } from "@/env/index";
import { authPost, layoutCookie } from "@/lib/auth/auth-handlers";
import { selectedLayout } from "@/utils/origins";

export async function POST(request: Request) {
  const layout = selectedLayout(new URL(request.url).searchParams.get("layout"));
  const response = await authPost(request, "google", layout);
  if (response.status === 303) {
    const jar = await cookies();
    if (layout) {
      jar.set(layoutCookie, layout, {
        httpOnly: true,
        maxAge: appConfig.cookies.layout.maxAge,
        path: "/",
        sameSite: "lax",
        secure: env.MYDEVPORTFOLIO_ORIGIN.startsWith("https:"),
      });
    } else jar.delete(layoutCookie);
  }
  return response;
}
