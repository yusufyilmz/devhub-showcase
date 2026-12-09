import { cache } from "react";

import { readConfirmedSession } from "@shared/auth/session";
import { supabaseServer } from "@shared/mezatonline-lib/db/server";

export const readVerifiedSession = cache(async () => readConfirmedSession(await supabaseServer()));
