import { authHandlers } from "@/features/auth/services/get-auth-handlers";

export const POST = authHandlers.signIn;
export const DELETE = authHandlers.signOut;
