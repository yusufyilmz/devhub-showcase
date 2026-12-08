# Shared contracts

Import shared types and Zod schemas from `@shared/types`. This package also owns the page, portfolio, and section definitions used by those schemas. The bundled public fallback profile is in `src/profile/profile/contract.ts`. Published profile storage is authoritative when configured. Named private or missing profiles must never borrow another person's fallback data.

App settings and page copy live in [`@shared/config`](../config/README.md).
