# Mezatonline — KVKK and legal launch review working plan (MT-035)

**Status:** Draft for privacy, Turkish legal counsel and product owner review. **Not an approved privacy notice, terms of service or legal interpretation.** This working plan can be used for a simulation pilot without transferring the approvals to engineering; do not enable live payment or restricted-category circulation on its basis.

**Source references:** [trust checklist](07-TRUST-COMPLIANCE.md), [listing policy](listing-policy.md), [unified member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md), [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md), [MVP acceptance matrix](12-MVP-ACCEPTANCE-MATRIX.md), [Notion MT-035](https://app.notion.com/p/41f31f7bdb56812a829dc1fa5c139a66).

## 1. Data processing inventory — validate against the deployed schema

| Data / event | Purpose to confirm | Expected actor / access boundary | Retention and legal basis (owner decision) |
| --- | --- | --- | --- |
| Account username, e-mail, auth identity and verification state | Authenticate, identify and contact members | Member; limited auth/support staff | **TBD:** counsel + privacy; do not log credentials or tokens |
| Public profile, display name, store appearance and approved listings | Member-selected public store | Public only for explicitly approved fields and eligible items | **TBD:** public removal vs statutory seller records |
| Seller identity, business/KYC and payout onboarding evidence | Financial, risk and seller verification checks where required | Authorized compliance/finance staff only; not public stores | **TBD:** provider contract and legal hold policy |
| Auction bids, offers, timestamps, winners and request IDs | Enforce offers, detect abuse and resolve disputes | Seller/bidder see only permitted facts; private audit for staff | **TBD:** transaction/dispute retention; never expose bid identity by default |
| Order, payment status, invoices, delivery and refunds | Fulfill sale, reconcile balances, handle support | Parties to order and restricted operations roles | **TBD:** legally required accounting windows and deletion exceptions |
| Verified-purchase ratings, reviews and seller reputation evidence | Reputation and anti-fraud policy | Public aggregates/approved review text; underlying order private | **TBD:** invalidation, dispute and deletion policy |
| Favorites, watches, likes, follows, inbox and channel preferences | Member product features and optional notifications | Member only; public counts only where designed | **TBD:** deletion/consent interaction; never infer marketing consent |
| Device/network security signals and operator audit records | Abuse prevention, investigation and recovery | Least-privilege security/operations | **TBD:** proportionality, access and audit windows |
| Support messages, dispute documents and item provenance photos | Moderation, customer support and restricted-item verification | Assigned staff plus relevant parties only | **TBD:** legal hold, access logs and review of sensitive documents |

**Action:** Engineering and privacy jointly enumerate actual Supabase tables, bucket permissions, third-party telemetry, webhook fields and retention settings. This table is a checklist, **not evidence** that each field currently exists.

## 2. Collection-point notices and consent placement

| Journey | Required review / proposed surface | Evidence of compliance (not yet collected) |
| --- | --- | --- |
| Sign-up and identity confirmation | Current, localized privacy information and terms; distinct optional marketing consent | Legal-approved versions, locale, timestamp and user choice |
| Public profile/store editor | Public/private field warnings, publication visibility preview, member controls | Cross-account authorization and visibility tests |
| Item upload and restricted auction submission | Seller declaration, category-specific provenance and condition evidence, moderation policy | Required document checklist, staff decision and policy version |
| Bid / Buy Now confirmation | Binding auction rules, extension, reserve policy, cost/fee and applicable cancellation terms | Versioned acceptance before server-authoritative commit; MT-056/062 |
| Payment and shipping | Total charges, seller type, payment service, shipping and returns terms | Finance/legal-approved amounts, provider disclosures, order snapshot |
| Inbox and marketing settings | Required security/transactional updates separate from elective campaigns | Marketing opt-in/out audit; MT-060; retries respect current permissions |
| Data request and account deletion | Accessible support entry point, scope, identity confirmation and case tracking | Audited procedure below; MT-065 |

Do **not** publish draft consumer terms as binding policy. Use localized placeholders clearly labeled as pending legal review in staging; prevent finalization if a required approved version is missing.

## 3. Restricted categories, provenance and human decisions

1. Use the repository's listing policy to classify permitted, manual-review and prohibited classes. The taxonomy is not itself an approval decision; the site also permits ordinary goods such as clothing and electronics.
2. For antiques/cultural property or high-risk goods, require staff review of owner declarations, lawful origin, condition evidence and necessary permit information. Counsel must interpret applicable Turkish law and Law No. 2863, including export restrictions, before allowing any regulated class.
3. Deny known stolen, counterfeit, illicitly excavated or undocumented prohibited goods. A seller reputation badge **never** substitutes for item authenticity or regulatory review.
4. Persist moderation actor, timestamp, item and policy revision, reason category, evidence reference and outcome in private auditable storage, with staff access boundaries. Do not expose private provenance documents publicly.
5. Recheck listing visibility when category restrictions change, after credible reports, or when evidence is withdrawn. Appeals require an independent authorized operator.

**Required engineering evidence:** policy-to-taxonomy tests, RBAC and RLS-negative tests, review audit trail and prohibited-item suppression in feeds/search. **Required external evidence:** item-specific legal memo and responsible approver.

## 4. Data-subject request and incident escalation workflow

1. **Intake:** accept request through an access-controlled support channel; create opaque case ID; record request type (access, correction, deletion, objection, other) and received timestamp. Keep request description in private storage.
2. **Identity check:** verify requester through existing authenticated flow where possible. For non-authenticated requests, apply proportionate verification; never request passwords, sensitive documents by ordinary email or a public profile disclosure.
3. **Scope & legal hold:** map member identifiers to data controllers, sub-processors, Supabase storage, provider-held and support records. Identify statutory retention, contested orders and fraud holds without silently deleting audit evidence.
4. **Approval:** privacy owner decides scope; counsel verifies legal grounds, timelines, objections and exemptions under applicable KVKK requirements. Store legal rationale only in restricted case notes.
5. **Execute:** use a reviewed service workflow for export/correction/deletion/anonymization, preserving transactional integrity and RLS. Verify linked storage, search/cache, backup and vendor deletion policies; distinguish immediate removal from scheduled retention expiry.
6. **Communicate:** send a localized resolution or reasoned refusal through verified contact; include a follow-up route and avoid exposing protected third-party data.
7. **Audit & close:** retain case ID, decision, approver, affected systems, execution evidence, timestamps and access log under approved retention. Record appeals and escalation.

### Synthetic rehearsal (staging only)

- Create two synthetic members, one purchased order, one public profile and one restricted seller document. Request an export for member A; assert that no member B data is returned.
- Request profile removal while a test order is under an approved simulated hold; verify that public profile data is not exposed, the order remains accessible only to authorized parties, and the case records the documented exception.
- Verify staff roles cannot bypass object ownership and all operations create a private case audit.
- Redact all output, clean test data with a documented procedure, and attach pass/fail evidence to the Notion task.

## 5. External decision / approval register

| Decision | Owner | Status |
| --- | --- | --- |
| KVKK roles, lawful processing bases, notice text, consent rules and response timelines | Privacy + Turkish legal counsel | **Pending** |
| Record retention, legal holds, vendor processors and cross-border transfers | Privacy + legal + security | **Pending** |
| ETBİS, distance-selling, intermediary and consumer rights disclosures | Turkish legal counsel + product | **Pending** |
| Professional vs individual seller/invoicing, tax and provider disclosures | Finance + tax/legal | **Pending** |
| Restricted-category decision authority, Law No. 2863, evidence requirements | Legal + compliance + category owner | **Pending** |
| Staging tests for public/private data isolation, deletion and moderation | Engineering + security | **Not performed by this document** |

**Completion rule for MT-035:** approved published notices at actual collection points, category restrictions enforced in code and moderation, a synthetic request successfully traced end-to-end, and all required owner/legal signatures. This document alone does not satisfy the task.
