import type { z } from "zod";

import type { aiEditProposalSchema } from "./schema";

export type AiEditProposal = z.infer<typeof aiEditProposalSchema>;
