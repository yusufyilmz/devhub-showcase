# Persisted fields and compatibility

Use this once for a change that adds or alters stored data. A copy edit or layout-only change does not require a schema change.

1. Locate the owning type, defaults and validator in `packages/types/src`. For `PortfolioProfile`, inspect `packages/types/src/profile/profile/contract.ts` and `packages/types/src/profile/profile/schema.ts`. Preserve the field name through the full flow. Accept old documents through an optional field, default or established normalization.
2. Trace the sources that can supply this value, such as templates, Google import, CV extraction and the editor. Check save validation, owner filtering, revision guards, public projection and relevant renderers. Apply the repository’s business rules to privacy, visibility and publication. Keep private saves independent of publication.
3. For PageForge blocks, follow the sections workflow for registry, renderer and SQL checks. New site image fields must pass through `private.pageforge_section_asset_ids`. Database and production operations retain their separate authorization requirements.
4. Test valid, rejected and omitted values. Round-trip a legacy document through the affected editor and save path. Check which values reach public pages and PDF downloads. Include a negative case for private data. For profile fields, start with `pnpm exec vitest run --project @internal/types packages/types/src/profile`.
