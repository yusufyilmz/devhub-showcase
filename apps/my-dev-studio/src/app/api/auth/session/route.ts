import { authHandlers } from "@/features/auth/get-auth-handlers";

export const POST = authHandlers.signIn;
export const DELETE = authHandlers.signOut;
