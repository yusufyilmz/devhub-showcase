import { z } from "zod";

import {
  createManagedPortfolio as createManaged,
  transferManagedPortfolio as transferManaged,
} from "@internal/lib/services/managed-portfolios";
import { profileSchema, usernameSchema } from "@internal/types";

import { managedIssue, parseManagedBody } from "./get-api";

const createInput = z.object({ profile: profileSchema, username: usernameSchema });
const transferInput = z.object({ email: z.email(), revision: z.number().int().min(1) });

export async function createManagedPortfolio(body: string) {
  try {
    return await createManaged(() => createInput.parse(parseManagedBody(body)));
  } catch (error) {
    return managedIssue(error);
  }
}

export async function transferManagedPortfolio(id: string, body: string) {
  try {
    return await transferManaged(id, () => transferInput.parse(parseManagedBody(body)));
  } catch (error) {
    return managedIssue(error);
  }
}
