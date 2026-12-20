import { authPost } from "../../lib/auth-handlers";
import { env } from "../../lib/env";

export async function POST(request: Request) {
  const response = await authPost(request, "signOut");
  if (!response.ok) return response;
  return new Response(null, {
    headers: { "Cache-Control": "no-store", Location: `${env.MYDEVPORTFOLIO_ORIGIN}/` },
    status: 303,
  });
}
