import { ZodError, z } from "zod";

import type { PortfolioWorkspace } from "@shared/types";
import { validatePublicProfile } from "@shared/types";

import {
  createPortfolioAccessServer,
  type PortfolioAccessConfiguration,
} from "../../db/portfolio-access";
import { ProfileAccessError } from "../profile/index";
import { getProfileWorkspaceClient } from "../profile/workspace-client";
import { accessAttemptBucket, hashPortfolioPassword } from "./password";

export type PortfolioPublicationServiceDependencies = {
  workspace: (id?: string) => Promise<PortfolioWorkspace>;
  portfolioAccessConfiguration: () => PortfolioAccessConfiguration;
};

const maxRequestBytes = 1024;
export const portfolioPublicationInputSchema = z
  .object({
    password: z.string().min(12).max(128).optional(),
    publish: z.boolean(),
    revision: z.number().int().min(1),
  })
  .strict();

export type PortfolioPublicationInput = z.output<typeof portfolioPublicationInputSchema>;

export type PublicationStatusResult =
  | {
      ok: true;
      currentRevision: number;
      published: {
        profile?: ReturnType<typeof validatePublicProfile>;
        revision: number;
        updated_at: string;
        username: string;
      } | null;
      publishedCv: ReturnType<typeof validatePublicProfile> | null;
    }
  | { ok: false; error: string };

export type PublicationChangeResult =
  | { ok: true; isPublic: boolean; revision: number }
  | { ok: false; error: string };

const failureMessage = "Publication storage is unavailable. Your saved draft is unchanged.";

class PortfolioPublicationService {
  constructor(private readonly dependencies: PortfolioPublicationServiceDependencies) {}

  async publicationStatus(id?: string): Promise<PublicationStatusResult> {
    try {
      const workspace = await this.dependencies.workspace(id);
      const client = getProfileWorkspaceClient(workspace);
      const snapshot = await workspace.readProfile();
      if (!snapshot?.id) return { error: "Profile unavailable.", ok: false };
      const result = await client
        .from("portfolio_publications")
        .select("revision,username,updated_at,document")
        .eq("id", snapshot.id)
        .maybeSingle();
      if (result.error) throw new Error("storage");
      const cv = await client
        .from("portfolio_public_cvs")
        .select("document")
        .eq("id", snapshot.id)
        .maybeSingle();
      if (cv.error) throw new Error("storage");
      const published = result.data
        ? {
            profile: validatePublicProfile(result.data.document),
            revision: result.data.revision,
            updated_at: result.data.updated_at,
            username: result.data.username,
          }
        : null;
      return {
        currentRevision: snapshot.revision,
        ok: true,
        published,
        publishedCv: cv.data ? validatePublicProfile(cv.data.document) : null,
      };
    } catch (error) {
      return this.failure(error);
    }
  }

  /** Changes publication for the authorized workspace; identity never comes from the input. */
  async changePublication(input: unknown, id?: string): Promise<PublicationChangeResult> {
    try {
      const workspace = await this.dependencies.workspace(id);
      const client = getProfileWorkspaceClient(workspace);
      if (new TextEncoder().encode(JSON.stringify(input) ?? "").length > maxRequestBytes)
        return { error: "Request too large.", ok: false };
      const parsed = portfolioPublicationInputSchema.parse(input);
      // Identity comes from the authorized workspace, never from the request body.
      const snapshot = await workspace.readProfile();
      if (!snapshot?.id) return { error: "Profile unavailable.", ok: false };
      if (
        parsed.password &&
        (!parsed.publish || snapshot.profile.publicationVisibility !== "password")
      )
        return {
          error: "Save password access mode before setting a publication password.",
          ok: false,
        };
      if (parsed.password && snapshot.revision !== parsed.revision)
        return {
          error: "The saved revision changed. Refresh before publishing.",
          ok: false,
        };
      let digest: string | undefined;
      if (parsed.password) {
        const server = createPortfolioAccessServer(
          this.dependencies.portfolioAccessConfiguration(),
        );
        const reserved = await server.client.rpc("reserve_portfolio_access_attempt", {
          request_bucket: accessAttemptBucket(snapshot.id, "owner-publication", server.secret),
        });
        if (reserved.error) throw new Error("storage");
        if (reserved.data !== true)
          return { error: "Too many password changes. Try again later.", ok: false };
        digest = await hashPortfolioPassword(parsed.password);
      }
      const result = digest
        ? await client.rpc("publish_portfolio_with_password", {
            expected_revision: parsed.revision,
            password_digest: digest,
            profile_id: snapshot.id,
          })
        : await client.rpc("set_portfolio_publication", {
            expected_revision: parsed.revision,
            profile_id: snapshot.id,
            publish: parsed.publish,
          });
      return this.publicationResult(result, parsed.publish);
    } catch (error) {
      return this.failure(error);
    }
  }

  failure(error: unknown): { ok: false; error: string } {
    if (error instanceof ProfileAccessError)
      return { error: "Publication access denied.", ok: false };
    if (error instanceof ZodError || error instanceof SyntaxError)
      return { error: "Invalid publication request.", ok: false };
    return { error: failureMessage, ok: false };
  }

  publicationResult(
    result: { data: unknown; error: { code?: string } | null },
    publish: boolean,
  ): PublicationChangeResult {
    if (result.error?.code === "22023")
      return {
        error: "A publication password is required. Use 12–128 characters.",
        ok: false,
      };
    if (result.error?.code === "40001" || result.error?.code === "23505")
      return {
        error:
          "The saved revision or public URL changed. Refresh publication status before trying again.",
        ok: false,
      };
    if (result.error?.code === "42501") throw new ProfileAccessError();
    if (result.error) throw new Error("storage");
    return { isPublic: publish, ok: true, revision: result.data as number };
  }
}

export function createPublicationHandlers(dependencies: PortfolioPublicationServiceDependencies) {
  const service = new PortfolioPublicationService(dependencies);
  return {
    changePublication: service.changePublication.bind(service),
    publicationStatus: service.publicationStatus.bind(service),
  };
}
