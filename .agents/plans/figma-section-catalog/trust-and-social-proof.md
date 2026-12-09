# 03.11 · Trust & Social Proof

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6767) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Testimonials

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2040-102497) · `packages/ui/src/sections/trust-and-social-proof/testimonials/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Testimonials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8643) | Variant set | [TestimonialsSection.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/testimonials/TestimonialsSection.figma.ts) | Verified (6 snippets) |

### Reviews

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1910) · `packages/ui/src/sections/trust-and-social-proof/reviews/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Portfolio sections / Reviews](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6139) | Variant set | [ReviewSection.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/reviews/ReviewSection.figma.ts) | Verified (3 snippets) |

### Referrals

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1909) · `packages/ui/src/sections/trust-and-social-proof/referrals/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Portfolio sections / Referrals](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6096) | Variant set | [ReferralSection.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/referrals/ReferralSection.figma.ts) | Verified (3 snippets) |

### Clients

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2941) · `packages/ui/src/sections/trust-and-social-proof/clients/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Clients](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-7061) | Variant set | [ClientsSection.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/clients/ClientsSection.figma.ts) | Verified (3 snippets) |

### Credentials & Recognition

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2946) · `packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Awards](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-7134) | Variant set | [AwardsSection.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/AwardsSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / Credentials / Certifications and licenses](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2354-4745) | Variant set | [CertificationsAndLicenses.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/CertificationsAndLicenses.figma.ts) | Verified (2 snippets) |

### Stats

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4949) · `packages/ui/src/sections/trust-and-social-proof/stats/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Stats](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8576) | Variant set | [StatsSection.figma.ts](../../../packages/ui/src/sections/trust-and-social-proof/stats/StatsSection.figma.ts) | Verified (6 snippets) |

## Execution checklist

- [ ] **C11.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C11.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C11.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C11.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
