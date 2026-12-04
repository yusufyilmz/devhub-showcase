import { z } from "zod";

import { profileSchema, usernameSchema } from "@shared/lib/profiles";

import { managedIssue, parseManagedBody } from "./get-api";
import { createManaged, managedRepository, requirePortfolioAdmin } from "./get-portfolios";

const createInput = z.object({ profile: profileSchema, username: usernameSchema });
const transferInput = z.object({ email: z.email(), revision: z.number().int().min(1) });

export async function createManagedPortfolio(body: string) {
  try {
    const admin = await requirePortfolioAdmin();
    const input = createInput.parse(parseManagedBody(body));
    return await createManaged(admin, input.username, input.profile);
  } catch (error) {
    return managedIssue(error);
  }
}

export async function transferManagedPortfolio(id: string, body: string) {
  try {
    const admin = await managedRepository(id);
    const input = transferInput.parse(parseManagedBody(body));
    const { error } = await admin.client.rpc("transfer_managed_portfolio", {
      expected_revision: input.revision,
      profile_id: admin.repository.id,
      target_email: input.email,
    });
    if (error) {
      return {
        error: ["22023", "23505", "40001"].includes(error.code)
          ? error.message
          : "Could not transfer this portfolio.",
        status: 409,
      };
    }
    return { ok: true as const };
  } catch (error) {
    return managedIssue(error);
  }
}
