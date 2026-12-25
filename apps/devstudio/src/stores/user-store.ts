"use client";

import { createUserStore } from "@mystudio/services/user";

/** Studio's one display cache of the signed-in user. */
export const { useUserStorageSync, useUserStore } = createUserStore({
  name: "mystudio",
  version: 2,
});
