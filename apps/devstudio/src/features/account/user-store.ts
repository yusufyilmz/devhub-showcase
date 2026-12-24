"use client";

import { storage } from "@internal/runtime/storage";
import { createUserStore } from "@mystudio/services/user";

/** Studio's one display cache of the signed-in user. */
export const { useUserStorageSync, useUserStore } = createUserStore({
  name: storage.name,
  version: storage.version,
});
