import { authPost } from "@/lib/auth/auth-handlers";

export async function POST(request: Request) {
  return authPost(request, "signIn");
}
