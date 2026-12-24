# AI page composer

## Status

The composer is server code with tests. The Studio does not call it yet. The planned Step 5 adds the preview and the accept, reject and undo controls. Drafts are proposals for the owner to review and save. The composer never publishes.

## Where the code lives

| Part | Source |
| --- | --- |
| Design-model interface, selection and OpenAI adapter | [`packages/assistant/src/generation`](../../packages/assistant/src/generation/design-model.ts) |
| Anthropic adapter | [`anthropic-design-model.ts`](../../packages/assistant/src/generation/anthropic-design-model.ts) |
| Composer that calls the model | [`pageforge-recipe.ts`](../../packages/assistant/src/studio/pageforge-recipe.ts) |
| Recipe format, fact check and builder | [`packages/pageforge/src/document/recipes`](../../packages/pageforge/src/document/recipes/index.ts) |
| Tagged references and search | [`packages/pageforge/src/catalog/references`](../../packages/pageforge/src/catalog/references/search.ts) |
| Cost estimates | [`cost.ts`](../../packages/assistant/src/generation/cost.ts) |
| Comparison runner and fixed briefs | [`comparison`](../../packages/assistant/src/generation/comparison) |

The recipe folder does not import the catalog or the editor. The catalog-aware reference search sits under the catalog folder.

## Choosing the provider

The default is OpenAI, through the same EDITOR path that PageForge already uses. Anthropic is used only when all three settings are present on the server:

| Setting                     | Value                                       |
| --------------------------- | ------------------------------------------- |
| `PAGEFORGE_DESIGN_PROVIDER` | Exactly `anthropic`                         |
| `ANTHROPIC_API_KEY`         | A key from the Claude Console               |
| `ANTHROPIC_DESIGN_MODEL`    | A model ID, for example `claude-sonnet-5-6` |

If any of the three is missing, or the setting has any other value, the composer behaves exactly as before and uses OpenAI. Nothing switches to Anthropic on its own. Before enabling it for customer content, check the data retention terms for the chosen model in the [Anthropic retention page](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention). The plan requires a 30-day retention check for Opus 5.6 and a privacy-text update.

The Anthropic adapter calls the Messages API at `https://api.anthropic.com/v1/messages` with the `2026-10-21` API version. It sends one JSON Schema under `output_config.format`, and it reads the reply only when `stop_reason` is `end_turn`. Errors name the HTTP status and never the key, the brief or the reply.

## The recipe

The model returns a compact recipe, not the full command schema. Every choice comes from a closed list:

- `language`: `en` or `tr`.
- `pages`: up to six pages. Each has a `slug`, a `title`, a `layout` (`flow` or `cover`) and up to eight sections.
- Each section has a `scene` from the list below, a `surface` (`plain`, `muted`, `card`), a `width` (`contained`, `reading`, `bleed`), text fields, and up to twelve `items`.
- `missingFacts` and `summary` are returned for the owner.

Scenes: `intro-centered`, `intro-stacked`, `prose`, `action`, `features`, `pricing`, `testimonials`, `stats`, `steps`, `faq`. Each maps to one existing section kind and variant. Galleries are not offered, because photos come from the owner.

The model schema avoids union types, numeric limits and optional fields. Unused text is an empty string. The Zod schema then enforces the full limits, and unknown keys are rejected. A reply that fails the schema is refused with a generic message.

## Facts

The model may not invent facts. The check in [`facts.ts`](../../packages/pageforge/src/document/recipes/facts.ts) runs after the reply is parsed:

- A number with two or more digits, or a number with a currency or percent sign, must appear in the brief. Thousands separators are ignored, so `1.200 TL` matches `1200 TL`. A single digit such as a step number is not checked.
- Any e-mail address or link must appear in the brief.
- A testimonial's name and quote must appear word for word in the brief. Otherwise the testimonial is dropped.
- Any other field that fails the number or address check is emptied.

Each removal is reported in `missingFacts`. The draft still opens, because removed text becomes empty and sections with no text are left out and reported.

Names, places and claims that are not numbers are not verified by machine. Reviewers must read the draft against the brief before the owner sees it.

## Opening in the editor

`buildRecipeSite` returns a draft, and the draft is parsed with the editor's site schema before it is returned. A recipe that does not match the schema throws. The first page is the homepage, and every page is in the navigation. A cover page puts its first section in the hero region.

## Reference search

`findDesignReferences(brief)` returns three to five references from the tagged list. Subject tags count most, then use tags, then mood tags. Turkish suffixes match by their opening letters. When fewer than three tags match, the first catalog entries fill the list. The same brief always gives the same list.

## Cost and usage limits

[`cost.ts`](../../packages/assistant/src/generation/cost.ts) prices a call in whole micro-dollars, rounding up. The rates for Haiku 5.5, Sonnet 5.6 and Opus 5.6 come from the pricing page checked on 2026-12-24. Haiku 5.5 uses its higher rate for prompts over 100,000 tokens. Models without a configured price report no cost.

Cost-based limits do not need a database migration. A Redis counter can hold the micro-dollar total, with a check before each call and a charge after it, using the same pattern as the request budgets in `packages/lib`. `withinCostBudget` is the pure check. Wiring it into `packages/lib` and into the routes is outside this step's folders and needs approval.

## Comparison runner

The runner compares models on the fixed set of twenty briefs in [`briefs.ts`](../../packages/assistant/src/generation/comparison/briefs.ts), ten English and ten Turkish. Records keep metrics only: opened or not, page and section counts, removed facts, tokens, cost, time and a field for reviewer notes. They never contain brief text, prompts or drafts.

Dry run is the default. It uses fake models, makes no network calls and costs nothing:

```sh
pnpm exec tsx packages/assistant/src/generation/comparison/cli.ts --out=<path>/compare.json
```

Real calls need `--live`, and they need the matching key. Live OpenAI runs need `OPENAI_API_KEY`. Live Anthropic runs need `ANTHROPIC_API_KEY`. Options: `--models=openai-current,openai-reasoning,claude-haiku-5-5,claude-sonnet-5-6,claude-opus-5-6`, `--briefs=N`. Run live comparisons only after the owner approves the spend.

The acceptance test in the plan is a blind comparison by three reviewers: the new result must be preferred for at least 14 of 20 briefs. The runner records the inputs for that review. It does not do the review, and it does not render screenshots yet.
