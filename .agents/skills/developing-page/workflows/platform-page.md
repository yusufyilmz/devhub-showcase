# Platform page

For product pages such as the homepage, pricing, legal and sign-in. `PlatformLayout` renders the header, `main`, footer and skip link.

1. Read [product direction](../../repo-product-direction/SKILL.md). Match claims to the [feature inventory](../../../../docs/features.md).
2. Add the route under `apps/devstudio/src/app/(platform)` and the screen under `apps/devstudio/src/features/platform/<page>`. Keep the English and Turkish routes on one shared screen.
3. Compose the page from shared sections and blocks. Follow the [legal page](../../../../apps/devstudio/src/features/platform/legal/LegalPage.tsx):

```tsx
import { PlatformLayout } from "@mystudio/ui/platform-layout";
import { Section } from "@mystudio/ui/section";
import { SectionHeading } from "@mystudio/ui/section-heading";

<PlatformLayout {...platformLayoutLabels(locale)} background={{ gradient: "platform" }}>
  <Section
    aria-labelledby="pricing-heading"
    header={<SectionHeading id="pricing-heading" level={1} title={labels.title} />}
  >
    {/* Content */}
  </Section>
</PlatformLayout>;
```

- Do not add `PageMain` or `<main>`. The layout already has one.
- `main` is full width. Each `Section` sets its own content width.
- The first section or hero owns the `h1`. Later sections use level 2.
- A hero such as `HeroBlock` may draw its own background. Do not add a page background behind it.
- Set the title, description and language alternates in `metadata`, and add public pages to the sitemap.
