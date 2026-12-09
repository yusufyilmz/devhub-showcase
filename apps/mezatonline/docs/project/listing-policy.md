# Pilot listing policy

Sellers choose a category and an eligible subcategory. Every listing requires moderator approval before publication. Seller verification and item approval are separate decisions.

Clothing & Accessories, Electronics, and Home & Living use standard item review across their initial subcategories. Antiques & Collectibles uses the review tracks below.

| Subcategory                                  | Pilot disposition              |
| -------------------------------------------- | ------------------------------ |
| Clocks and watches                           | Standard item review           |
| Decorative arts and design objects           | Standard item review           |
| Art and prints                               | Standard item review           |
| Collectibles                                 | Standard item review           |
| Historic books, manuscripts, and ephemera    | Provenance and document review |
| Historic coins and medals                    | Provenance and document review |
| Potentially protected cultural property      | Specialist and document review |
| Archaeological finds and excavation material | Excluded from the pilot        |

For standard review, record the seller's right to sell, accurate photos, condition, known restoration, and the basis of material claims such as age, maker, or authenticity. Escalate any item with unresolved ownership, a possible protected classification, or unusual provenance to document review regardless of its selected category.

For document review, request the evidence needed to establish ownership, authenticity, applicable registration or permissions, and lawful transfer. Keep the item unpublished until a qualified reviewer records the applicable classification and approves publication. The Ministry of Culture and Tourism publishes [Law No. 2863, including Articles 23 to 27](https://uludagalan.ktb.gov.tr/TR-375922/2863-sayili-kultur-ve-tabiat-varliklarini-koruma-kanunu.html), covering protected movable assets, registration, collections, and trade. Use the [trust and compliance checklist](07-TRUST-COMPLIANCE.md) for launch sign-off.

Reject stolen, unlawfully excavated or trafficked, counterfeit, and otherwise unlawful items. Weapons, restricted wildlife products, and archaeological finds are outside the pilot. Decline items when essential ownership or clearance evidence cannot be verified. A descriptive category or verified seller badge alone is insufficient for approval.

The public policy, seller forms, and catalog share category and subcategory slugs from `@mezatonline/services/listing-policy`. The database derives each listing's parent category from its stored subcategory. When adding an eligible subcategory, add it to the taxonomy in a migration and add its English and Turkish labels.
