import { env } from "@internal/config/env";

import { allowAccountBudget } from "./account-budget";

export function allowCvImport(userId: string) {
  const configured = Number(env.CV_IMPORT_DAILY_LIMIT || 100);
  const total = Number.isSafeInteger(configured) && configured > 0 ? configured : 100;
  const daily = Math.max(1, Math.min(10, Math.floor(total / 10)));
  return allowAccountBudget("cv-import", userId, { daily, hourly: 3, total });
}
