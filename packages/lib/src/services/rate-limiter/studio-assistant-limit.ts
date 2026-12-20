import { allowAccountBudget } from "./account-budget";

const limits = { daily: 20, hourly: 10, total: 100 };

export function allowStudioAssistant(account: string) {
  return allowAccountBudget("studio-assistant", account, limits);
}

export function allowJobAssistant(account: string) {
  return allowAccountBudget("job-assistant", account, limits);
}

export function allowFitnessAssistant(account: string) {
  return allowAccountBudget("fitness-assistant", account, { daily: 100, hourly: 10, total: 100 });
}
