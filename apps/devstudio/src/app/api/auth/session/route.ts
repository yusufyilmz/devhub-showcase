import { authHandlers } from "@/lib/auth/get-auth-handlers";

export const POST = authHandlers.signIn;
export const DELETE = authHandlers.signOut;
