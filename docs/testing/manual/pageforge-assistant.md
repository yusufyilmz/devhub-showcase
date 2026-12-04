# PageForge assistant review

Use [Sites](http://localhost:3001/studio/sites) with PageForge enabled. Real provider verification requires a disposable Pro owner with an assigned portfolio, a Studio Assistant allowance, and an isolated configuration for OpenAI, Redis and Supabase.

1. Open **Generate a site draft**, enter a fictional brief for two pages and request a proposal. Check the pages, missing facts and suggested content. Dismiss it and confirm the site list and public routes are unchanged.
2. Change the brief and generate a second proposal. Choose an available handle and apply. The homepage opens in the ordinary Page Builder. Check internal links, then edit and save a section. The hosted public URL returns 404 until you explicitly review and publish.
3. On a saved page, select a section and open **Revise selected section with AI**. Review the current and proposed text. Apply the proposal. Other sections, image references and menu or CTA destinations should remain intact. Existing public content changes only on publication.
4. Repeat while a second tab saves the target page. Applying the older proposal should return a revision conflict. Try canceling an in-flight request and retry after a provider error. The editor should retain the brief and surface the result.
5. Inspect the disposable billing ledger. Generation reserves a single Studio Assistant attempt per request ID. Repeated submission of that ID cannot reserve again. Applying or dismissing an existing proposal consumes no additional attempt. The shared allowance counts a reserved attempt after provider work begins, including a failed or canceled attempt.
6. Collect proposal elapsed milliseconds and reported input and output token counts. In the hosted pilot, calculate median and tail latency and compute provider cost from the actual model and its recorded rates. Inspect structured logs for outcomes without prompts, documents, credentials, provider payloads or proposal tokens.

**Transport check.** On the [PageForge assistant](http://localhost:3001/studio/sites/assistant) at `/studio/sites/assistant`, open the browser network panel, then use **Generate proposal** and **Apply reviewed proposal**. Expect generation to POST to `/api/studio/sites/assistant` and approval to submit a Server Action from the assistant page, then open the draft editor. The DOM test verifies the approval callback and generation requests. Hosted manual check **Not run**.

The mock service and DOM tests exercise validation, ownership, stale drafts, cancellation, failure and retry, metering, and explicit apply. The real provider latency, token cost and disposable hosted billing journey remain to be measured.
