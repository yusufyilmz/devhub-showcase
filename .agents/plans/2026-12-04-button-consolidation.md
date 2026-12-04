# Button consolidation implementation plan

> **For agentic workers:** use superpowers:subagent-driven-development or superpowers:executing-plans, task by task. Mark checklist entries with `node .agents/skills/create-plan/scripts/mark-task.mjs` only after real verification.

**Goal:** Reduce `packages/ui/src/buttons/button` to a stock shadcn `Button`, and move every project-specific variant and convenience prop into one `StudioButton`.

**Architecture:** `Button` (`@shared/ui/button`) keeps shadcn's `variant`/`size` `cva`, plus `asChild`. `StudioButton` (`@shared/ui/studio-button`) wraps `Button`: it maps studio looks to Tailwind classes merged with `cn` and adds `kind`, `loading`, icons, `href` and `fullWidth`. Callers using the extras switch components with their props unchanged.

**Tech stack:** React 19, `@base-ui/react/button`, `@radix-ui/react-slot`, `class-variance-authority`, `cn` (clsx + tailwind-merge), `lucide-react`, Vitest with jsdom, Storybook.

**Spec:** [Button consolidation design](2026-12-04-button-consolidation-design.md)

## Global constraints

- Styling uses Tailwind utilities in `cva`/`cn` only. Add no new CSS files or global selectors.
- `@shared/ui` must not import `next/navigation` for buttons. Behaviour arrives through `onClick` or `href`.
- Add no re-export shims. Delete the old exports `./buttons` and `./action-button` from `packages/ui/package.json`.
- Keep `data-slot="button"` on `Button` and `data-studio-button="primary|subtle"` on studio looks (CSS selects on both).
- Do not commit unless the user asks (AGENTS.md). Preserve unrelated staged work: the branch already has staged button moves.

## Review focus

1. A migrated `<Button>` with no `variant` must keep shadcn's `default` look. `StudioButton` defaults to `primary`, so the migration writes `variant="default"` explicitly. Test: `StudioButton variant="default"` carries the shadcn default classes and has no `data-studio-button` attribute.
2. A disabled or loading `href` button must not navigate. Test: kept from the current `Button.test.tsx`.
3. `variant="unstyled"` keeps the native `type="submit"` default; every other variant defaults to `"button"`. Test: kept.
4. A `kind` with `children` shows the children, not the default label. Test in Task 1.
5. RTL: the `back` icon flips (`rtl:rotate-180`). Test: the icon class is asserted in Task 1.

---

### Task 1: Create `StudioButton`

**Files:**

- Create: `packages/ui/src/buttons/studio-button/StudioButton.tsx`, `types.ts`, `styles.ts`, `index.ts`, `StudioButton.test.tsx`, `StudioButton.stories.tsx`
- Move: `packages/ui/src/buttons/button/studio-button.ts` → `packages/ui/src/buttons/studio-button/class.ts` (exports `studioButtonClass`, with keys renamed `primary` and `subtle`)
- Modify: `packages/ui/package.json` (add `"./studio-button": "./src/buttons/studio-button/index.ts"`), `packages/ui/src/buttons/index.ts` (add `export * from "./studio-button"`)

**Interfaces:**

- Produces:

  ```ts
  type StudioButtonVariant =
    | "primary"
    | "subtle"
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | "destructive"
    | "text"
    | "unstyled";
  type StudioButtonKind = "download" | "back" | "home" | "project" | "add";
  type StudioButtonProps = Omit<ComponentProps<typeof Button>, "variant"> & {
    variant?: StudioButtonVariant; // default "primary"
    kind?: StudioButtonKind;
    loading?: boolean;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    href?: string;
    target?: string;
    rel?: string;
    download?: string | boolean;
    fullWidth?: boolean;
  };
  export function StudioButton(props: StudioButtonProps): JSX.Element;
  export const studioButtonClass: { primary: string; subtle: string };
  ```

- `kind` defaults (icon / label): `download` → `Download` / "Download CV"; `back` → `ArrowLeft` (`rtl:rotate-180`) / `copy.cta.goBack`; `home` → `House` / `copy.cta.home`; `project` → endIcon `ArrowUpRight` / no label; `add` → `Plus` / `copy.cta.addProject`. An explicit `startIcon`, `endIcon` or `children` overrides the default.
- Mapping to `Button`: `primary` and `subtle` render `Button variant="default"` and `variant="outline"`, with `studioButtonClass[...]` merged through `cn`. `text` renders `Button variant="ghost"` with the current `text` classes merged. `unstyled` bypasses `Button`'s `cva` and renders a native `<button>` (or `<a>` when `href` is set) with `data-slot="button"`, the cursor class and the caller's `className` only. The shadcn variants pass through unchanged.

- [ ] **Step 1: Write the failing tests** in `StudioButton.test.tsx` (`describe("StudioButton")`):
  - The loading, href, disabled-link, slotted-link, cursor and unstyled-submit cases moved from `button/Button.test.tsx`, rewritten against `StudioButton`.
  - `"defaults to the primary studio look"`: `data-studio-button="primary"` and the class contains `min-h-[46px]`.
  - `"passes shadcn variants through untouched"`: `variant="default"` has no `data-studio-button` attribute.
  - `"kind back renders the go-back label and a flipped icon"`: the name is "Go Back" and the svg class contains `rtl:rotate-180`.
  - `"children override the kind label"`: `kind="home"` with children "Start" → the name is "Start".
  - `"kind download keeps download attribute on links"`: `href="/cv.pdf" download="cv.pdf"` → the `download` attribute is `cv.pdf`.
- [ ] **Step 2: Run** `pnpm exec vitest run --project unit packages/ui/src/buttons/studio-button/StudioButton.test.tsx`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement** the files above. Take the content, icon, `href`/anchor and loading logic from the current `button/Button.tsx`; `StudioButton` owns it now.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Stories:** move `ActionButton`, `DownloadCV`, `GoBack`, `Home` and `AddProject` stories into one `StudioButton.stories.tsx`, with one story per `variant` and per `kind`.

### Task 2: Migrate callers and delete the old buttons

**Files:**

- Delete: `button/ActionButton.tsx`, `button/ActionButton.stories.tsx`, `button/StudioButton.tsx`, `button/presets.ts`, `button/navigation-presets.tsx`, `button/portfolio-presets.tsx`, and the `AddProject`, `DownloadCV`, `GoBack`, `Home` and `Project` stories
- Modify: `packages/ui/package.json` (remove `./buttons` and `./action-button`), `button/index.ts`, and the callers below

**Interfaces:**

- Consumes: `StudioButton` and `studioButtonClass` from Task 1.

- [ ] **Step 1: Run the `StudioButton` callers migration** (17 files that import `StudioButton`):
  - Change the import to `@shared/ui/studio-button` (or the relative `../../buttons/studio-button` inside `packages/ui`).
  - Replace `tone="secondary"` with `variant="subtle"` and remove `tone="primary"`.
- [ ] **Step 2: Repoint `studioButtonClass`** in `sections/{studio,skills-section,hero-section,summary-section}/styles.ts` and `google-import/styles.ts`. Change the import to the `studio-button` folder and replace `.secondary` with `.subtle`.
- [ ] **Step 3: Migrate `Button` callers that use the extras.** List them with `grep -rlE 'from "@shared/ui/button"' apps packages --include='*.tsx' | xargs grep -lE 'loading=|fullWidth|startIcon|endIcon|href=|variant="(unstyled|text)"'`. In each file, swap the import and the JSX tag to `StudioButton`. Where the old `<Button>` had no `variant`, add `variant="default"`. Leave the other props unchanged. Inspect multi-line JSX by hand; do not regex it.
- [ ] **Step 4: Migrate the special cases:**
  - `ActionButton` in `packages/assistant/src/chat/components/assistant-chat/chat-input.tsx` and `chat-list.tsx`: `contained` → `default`, `outlined` → `secondary`, `ghost` → `ghost`.
  - `views/error/ErrorPage.tsx`: back becomes `<StudioButton kind="back" variant="outline" size="lg" onClick={() => router.back()} />`, and home becomes `kind="home"` with `onClick={() => router.replace("/")}`. `useRouter` lives in the view, and the `className` stays.
  - `views/not-found/NotFoundPage.tsx`: same as the error page's back button.
  - `packages/ui/src/sections/cv-section/CVSection.tsx`: `<StudioButton kind="download" variant="default" href={cvHref} download={cvFileName} className="h-auto min-h-10 w-full ..." />`. Add `cvHref`/`cvFileName` props to `CVSection`, defaulting to `"/cv.pdf"` and `"cv.pdf"`, and pass the current values from the Studio caller.
- [ ] **Step 5: Verify** with `pnpm typecheck`. Expected: 0 errors. Then `grep -rn 'ActionButton\|GoBackButton\|HomeButton\|DownloadCVButton\|@shared/ui/buttons"\|tone=' apps packages --include='*.tsx' --exclude-dir=node_modules`. Expected: no matches.

### Task 3: Reduce `Button` to shadcn

**Files:**

- Modify: `button/Button.tsx`, `button/styles.ts`, `button/types.ts`, `button/Button.test.tsx`, `button/Button.stories.tsx`, `button/index.ts`

**Interfaces:**

- Produces: `Button(props: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean })` and `buttonVariants`. The variants are `default | outline | secondary | ghost | link | destructive`; the sizes are unchanged. Keep the current token classes for each variant so nothing changes visually.

- [ ] **Step 1: Write the failing test:** rewrite `Button.test.tsx` to cover the shadcn contract only:
  - `data-slot="button"` and `data-variant` are present
  - `type` defaults to `"button"`
  - `asChild` renders the child `<a>` with the button classes
  - The cases that moved to `StudioButton` are deleted
  - Add `"does not accept studio props"` as a `// @ts-expect-error` on `<Button loading />`.
- [ ] **Step 2: Implement:** remove `colorScheme`, `loading`, icons, `href`, `fullWidth`, the cursor helper, the `text`/`unstyled` variants and the color maps. `Button` becomes about 25 lines, as in shadcn: `cn(buttonVariants({ variant, size, className }))`.
- [ ] **Step 3: Run** `pnpm exec vitest run --project unit packages/ui/src/buttons` and `pnpm typecheck`. Expected: PASS and 0 errors.
- [ ] **Step 4: Stories:** `Button.stories.tsx` shows each shadcn variant and size only.

### Task 4: Docs, catalogs and gates

- [ ] **Step 1: Update** `docs/testing/manual/shared-ui-inventory.md` for the button names. Update the UI package skill (`.agents/skills/developing-ui-package/SKILL.md`) and the `packages/ui` catalog template if they name `ActionButton` or the presets.
- [ ] **Step 2: Run** `pnpm generate:catalogs`, then `pnpm check:catalogs`, `pnpm check:exports`, `pnpm check:architecture`, `pnpm check:docs` and `pnpm check:links --no-external`. Expected: all pass.
- [ ] **Step 3: Run** `pnpm --filter storybook-app build-storybook`. Expected: the build succeeds, and the `StudioButton` and `Button` stories render.
- [ ] **Step 4: Run** `pnpm build:studio` and `pnpm build:fitness`. Expected: both succeed.

## Execution checklist

- [ ] **P1.1** `StudioButton` tests written and failing
- [ ] **P1.2** `StudioButton` implemented; its tests pass
- [ ] **P1.3** `StudioButton` stories consolidated
- [ ] **P2.1** `StudioButton` callers migrated (`tone` → `variant`)
- [ ] **P2.2** `studioButtonClass` importers repointed
- [ ] **P2.3** `Button` extras callers migrated to `StudioButton`
- [ ] **P2.4** `ActionButton`, presets and old exports removed; special cases migrated; typecheck passes
- [ ] **P3.1** `Button` reduced to shadcn; button tests and typecheck pass
- [ ] **P4.1** Docs and catalogs updated; repository checks pass
- [ ] **P4.2** Storybook, Studio and Fitness builds pass
- [ ] **P4.3** Diff reviewed for unrelated files
