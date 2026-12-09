# Pilot catalog review

Use a verified seller and a separate moderator or admin from [pilot administration](pilot-roles.md).

1. Create an item in **Seller listings** and submit it for review. Its status changes to **Pending review** and its content stays read-only during review.
2. From **Seller review**, open **Item review** with the reviewer account. Check the item category and any required provenance documents under the [pilot listing policy](../../project/listing-policy.md). Use the private review process for provenance documents.
3. Request changes and leave a note. Verify that the seller sees the note in their review history and can edit and resubmit the item.
4. Approve the resubmission. Verify that the seller can see the decision in their history. An approved item is eligible for publication after the remaining auction requirements are met.
5. Submit another item and reject it. Verify that the seller sees **Rejected** and that the item leaves the queue.
6. Try opening the review page with an ordinary account. A reviewer who is also a seller can submit their own item but cannot review it.

The [catalog browser tests](../../../tests/e2e/pilot-catalog.spec.mjs) cover the request and approval flow.
