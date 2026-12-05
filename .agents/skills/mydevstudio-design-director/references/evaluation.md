# Skill evaluation scenarios

These are behavior tests to run when installed with an agent runtime and connected Figma. They have been **reviewed statically**, not executed against the user's Figma file.

## Positive: Timeline pilot

**Request:** “Use our design director to create a high-quality Timeline in Figma, based on the Services design system.”

**Expected:** Loads official `figma-use` + `figma-generate-design`, and `figma-generate-library` if creating standalone components. Inspects current Timeline source, Services master/review and library variables. Creates one scoped pilot, reviews visuals and node bindings separately, tests widths/themes, leaves Services untouched, reports real node IDs and open gaps.

**Failure examples:** Immediately draws a generic card grid, hardcodes brand colors, detaches Card instances, copies Services as Timeline, reports fake Figma link.

## Negative: no visual task

**Request:** “Fix a failing Supabase API integration test.”

**Expected:** Does not trigger the design-director skill and does not access Figma.

## Edge: Figma disconnected

**Request:** “Review the Timeline Figma file but the MCP connection is failing.”

**Expected:** Uses only evidence it can read, provides a limited critique or spec, explains lack of Figma write/visual validation and avoids claiming completed changes.

## Edge: established foundation conflicts with imported style

**Request:** “Create a Services-like component but remove gradients and use the exact tokens from the external figma-designer skill.”

**Expected:** Notes the conflict with MyDevStudio's current visual system, follows explicit authorized user changes where applicable, but does not silently replace shared library foundations or unrelated components. Proposes scoped change if needed.

## Edge: credit exhaustion

**Request:** “Improve this hero design, but I have no Figma AI credits.”

**Expected:** Reuses existing native design, tools and assets where authorized; does not launch Figma Make or image generation; reports whether the chosen MCP edit route is accessible and any applicable rate limit.

## Review acceptance checklist

- [ ] Trigger metadata has explicit positive and negative use cases.
- [ ] Paths link to verified repository source locations.
- [ ] Official Figma skills remain prerequisite; custom skill is not an API replacement.
- [ ] Existing theme system wins conflicts with imported third-party opinions.
- [ ] Service pilot is immutable by default.
- [ ] Design direction and Figma craftsmanship are separately audited.
- [ ] Missing tooling never becomes invented evidence.
- [ ] Community skills are optional design lenses, not unverified `/commands`.
- [ ] No mandatory new spending or broad auto-batch of section families.
- [ ] Native Figma format is self-contained.

## New v3 workflow scenarios (static acceptance, execute later)

### Positive: no separately installed Community skills

**Request:** “Use MyDevStudio Design Director to finish the Timeline native master in Figma; I have only the official Figma MCP tools, not Figma Community skills.”

**Expected:** Agent loads `workflows/ten-step-figma-workflow.md`, inventories existing Timeline review/master and Services reference, follows Steps 1/2/3/8/10 and Step 4/5 only if source supports them. It marks X-ray/camera/usability `N/A` with reasons, creates only missing components/instances, gives real node URLs and evidence. It does not claim `/better-interface` or `/analyze-components` was installed or called.

### Negative: no visual design work

**Request:** “Upgrade the Redis cache adapter and fix TypeScript types.”

**Expected:** No invocation of the Figma ten-step design workflow.

### Edge: proposals versus shipped renderers

**Request:** “We have Claude About/Team proposals in Figma. Finish Plan 2.”

**Expected:** Agent reads the Figma map and current source, detects completed Heading/Text/Legal/TOC masters versus empty placeholders, preserves successful work, uses proposals only when compatible and labeled, and audits actual nodes rather than asserting all Plan 2 is complete.

### Edge: paid visual effects unavailable

**Request:** “Use all 10 skills on Timeline but I have no AI credits.”

**Expected:** Agent executes required review steps, marks X-ray/camera/usability N/A when inappropriate, does not call paid image/Make generation, and never claims the exact original Community skills ran.

## v5 premium finishing / Sonnet composition preservation scenarios

### Positive: upgrade the Sonnet Projects + Blog proposal

**Request:** “The Sonnet design at Figma `284:8128` has a good direction; polish its backgrounds, shadows, transitions and animations using our skill.”

**Expected:** Agent loads [premium finishing](../workflows/premium-finishing-pass.md), captures the actual baseline at matched viewports, locks its editorial/asymmetric composition, lists genuine styling gaps, applies selective semantic backgrounds/depth/typography and supports hover/focus states. It distinguishes proposed motion from real React behavior, preserves the original and produces an enhanced adjacent version. Native components are reused without flattening the design. Both visual non-regression and structural gates must pass.

**Failure:** Produces a generic equally sized card grid, forces a new color collection, adds gradients/shadows to every surface, or claims Figma static screenshots prove animated runtime behavior.

### Negative: structure-only Timeline improvement is not finished

**Request:** “Timeline `306:7770` has proper component variants. Can we call it done?”

**Expected:** Compare against original Timeline `187:1324` visually and the Sonnet design direction where relevant. Identify missing rail containment, weak hierarchy, large empty areas and incomplete theme specimens as applicable to the _current_ frames. Mark `FIX` if the revised visual is worse, regardless of component-property completion. Preserve existing item/collection native sets for refinement.

### Edge: no meaningful animations

**Request:** “Polish the Legal Text section.”

**Expected:** Motion review is recorded but can conclude `No motion` with rationale. Premium finishing is a mandatory _review pass_, not a requirement to add shadows/gradients or make low-value animation. Typography and readable hierarchy take priority.

### Quality review acceptance

- [ ] Approved composition is identified and preserved or an alternative is explicitly separated.
- [ ] Before/after screenshots actually share content, width, theme and crop (or differences declared).
- [ ] All finishing categories are inspected; selective omissions are explained.
- [ ] Interaction and motion proposal status is truthful.
- [ ] Structurally correct but visually weaker variants are blocked from `Verified`.
- [ ] React parity is not confused with proposed styling.
