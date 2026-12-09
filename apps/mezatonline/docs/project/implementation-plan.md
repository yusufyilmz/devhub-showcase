# First auction flow — implementation plan

Goal: end-to-end verification of one approved lot with two separate buyers on local Supabase. See [PRD](01-PRD.md) · [Repository decision](repository-decision.md).

1. Define tables, authorization, and transaction contracts under `supabase/migrations`. `tests/auction-db.test.mjs` exercises bids, buy-now, close, concurrency, idempotency, and access control on real PostgreSQL.
2. Add cookie-based server sessions in `packages/supabase`. Wire pilot sign-in, lot view, and confirmed offers in `app` to the `place_auction_offer` RPC. Amounts in kuruş; times shown in Europe/Istanbul.
3. Seed a sample lot and close job locally. Validate browser flow, build, and database tests with two test members. Push sources and CI to the private GitHub repo.

The pilot uses fixed close time and disables buy-now after the first valid bid. Database acceptance tests are required for concurrent bids, close races, retries, hidden reserve, and unauthorized writes. Real payments, public membership, and production deploy follow this milestone.
