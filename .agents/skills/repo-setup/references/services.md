# Shared services and validation

Use the [lib export map](../../../../packages/lib/package.json) for public service imports. [Shared types](../../../../packages/types/src) owns domain schemas and models.

- App routes verify caller identity and origin, then bind validated configuration and verified identities to shared factories. Shared implementations never import apps or app env modules.
- Preserve owner filters, publication checks, revision conflicts and bounded input. Public reads must never fall back to another person's private data.
- Shared validation lives in `@shared/types/profile` and `@shared/types/section`. Keep database clients and repositories internal to lib.
- Preserve saved documents that omit newer fields. Change persisted fields in their models, validators, imports/saves and renderers together.
- Do not publish, transfer ownership, change roles or run production migrations as a side effect of code work. Use fictional fixtures; never log raw profiles, prompts, credentials or provider responses.
- Use relative imports inside the owning package, declared dependencies across packages, and shallow public export paths. Do not restore a forwarding library package.

Run `pnpm check:project`, the affected unit/API tests, and production builds when module boundaries can affect bundling. Record any locally exercised schema or RLS behavior separately from hosted database verification.
