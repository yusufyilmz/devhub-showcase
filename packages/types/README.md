# Shared contracts

## When to read

Find a shared type, validate a saved document or check compatibility with older data.

## Choose a contract

Import from the public paths in the [package manifest](package.json). Use the [catalog](CATALOG.md) lookup command with an exact type, schema or helper name to find its import path.

| Import | Start here for |
| --- | --- |
| [`@internal/types/profile`](src/profile/index.ts) | `PortfolioProfile`, `profileSchema` and the distinction between editable and public profiles. |
| [`@internal/types/portfolio`](src/portfolio/index.ts) | Portfolio layout, language, section order and the fields exposed by `projectPublicProfile`. |
| [`@internal/types/section`](src/section/index.ts) | Portfolio section settings, available renderers and custom sections. |
| [`@internal/types/page`](src/page/index.ts) | Page documents, PageForge drafts, section composition and releases. |
| [`@internal/types/supabase`](src/supabase/index.ts) | Database types, including `Database` and `Json`. |

## Changing stored data

Update the type and runtime validation together. Check imports, saves and rendering with both an older document and a new one. For PageForge, follow the [section contract](../pageforge/docs/section-contract.md) through the editor, database checks and published reader.

Published storage is authoritative when configured. Never substitute the [bundled public profile](src/profile/profile/contract.ts) for a private or missing named profile.

Keep app settings and template defaults in [`@internal/config`](../config/README.md).
