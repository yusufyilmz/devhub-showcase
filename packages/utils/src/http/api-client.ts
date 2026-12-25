import axios from "axios";

import { env } from "@internal/config/env";

/** Configured JSON API client */
export const apiClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});
