# Mezatonline — Restricted item provenance and specialist review contract (MT-064)

**Status:** Proposed application/DB contract; not a declaration that storage policy, legal classification, or review UI is implemented. See [trust checklist](07-TRUST-COMPLIANCE.md), [listing policy](listing-policy.md), [unified member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md), and [Notion MT-064](https://app.notion.com/p/42131f7bdb568151992cf5a1ff93c4f0).

## Classification policy

Keep three distinct concepts: (1) ordinary personal **inventory** editable by its owner, (2) **auction submission/publication** requiring relevant moderation, and (3) **restricted item evidence** requiring independent specialist/legal approval. An earned Verified Seller badge can skip only routine seller approval for eligible safe auction lots; it must **never** skip restricted-item checks, provenance/permit requirements, fraudulent transaction holds or hard prohibited-item exclusion.

| Policy class | Example concern | Default submission treatment |
| --- | --- | --- |
| `allowed` | Ordinary eligible clothing/home/electronics | Owner may create eligible inventory; still enforce prohibited-item filters and auction publication policy |
| `evidence_required` | Claimed historical artifacts, high-value provenance or regulated item category | Private document intake and specialist decision required before restricted public publication; never silently auto-approve |
| `prohibited` | Stolen, counterfeit, illicitly excavated or otherwise unlawful goods | Deny public listing and auction submission outright; route suspicious evidence to permitted trust/legal team |
| `pending_classification` | Unrecognized category or missing required law/policy rule | Fail closed for public restricted publication; request review |

Concrete categories, permits, retention and jurisdiction-specific thresholds must be approved by a qualified Turkish specialist. A category name or a “Verified Seller” reputation icon is not an item-authenticity certification.

## Evidence data contract (proposal)

| Field | Expected shape / constraint |
| --- | --- |
| `item_id`, `revision_id`, `owner_id` | Stable UUIDs, owner from trusted session, revision tied to exact item/condition snapshot |
| `evidence_type` | Allowlisted provenance, ownership, condition, restoration, permit, specialist report or inspection |
| `document_storage_ref` | Private bucket object reference; never public URL or free-form user-supplied trusted path |
| `issuer`, `issued_at`, `reviewer_id`, `reviewed_at` | Untrusted owner claims separated from staff-verified attributes |
| `status` | `submitted`, `needs_changes`, `under_review`, `approved`, `rejected`, `revoked` |
| `policy_version`, `required_category_rule` | Immutable version of policy evaluated at submission/decision |
| `decision_reason_code`, `decision_note_private` | Controlled reason plus sensitive internal context; no accidental public exposure |
| `expires_at`, `document_hash`, `decision_event_id` | Expiry, content integrity and immutable audit trail |

Do not reuse item photos for private KYC/provenance documents. Signed download URLs should be short lived, verified against owner/reviewer assignment, and must never become searchable/public metadata. A moderator may see only assigned evidence; ordinary buyers must not infer the existence or contents of another owner's private evidence.

## Proposed transitions and publication guard

1. Member chooses category and describes condition/restoration; server derives the actual policy category and required evidence.
2. For `prohibited`, reject without creating a public listing. For `evidence_required`, accept private draft evidence subject to file validation, content-type/size controls, malware review, and audit.
3. Reviewer requests more information, approves, rejects or revokes with policy version and reason; preserve decision history, prior file hash and exact item revision.
4. **At public publication/auction approval time**, transactionally check item revision, category policy, current approved evidence, expiry, current legal hold and permitted seller/auction state. Stale approval fails closed; ownership/profile status cannot bypass.
5. When item content, condition, category, evidence or policy changes materially, invalidate affected approval, restrict public presentation where legally needed, and re-review.

## Tests and unresolved approvals

- [ ] Ordinary member and earned Verified Seller attempt to publish item with missing/expired/forged evidence: deny both.
- [ ] Approve specific item revision, then alter category or item photos: stale approval no longer authorizes new revision.
- [ ] Private attachment ID enumeration, cross-member reads, public bucket access, signed link expiry, moderator impersonation: all denied.
- [ ] Reviewer reason and immutable event chain retained after status change and attempted duplicate approval.
- [ ] Counsel approves precise category rules; product decides permitted evidence types, moderator staffing and owner-facing wording.
