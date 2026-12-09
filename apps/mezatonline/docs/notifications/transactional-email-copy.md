# Mezatonline — Transactional e-mail copy and delivery contract (MT-029 / MT-060)

**Status:** Engineering copy and integration specification; **no e-mail delivery is enabled by this file**. All external messages must be derived from committed server-authoritative states. This draft does not authorize contacting real members. References: [Notion MT-029](https://app.notion.com/p/41f31f7bdb568152814ee00f34525b61), [MT-060](https://app.notion.com/p/42131f7bdb56811ca600e590841aa374), [observability guide](../observability.md), [PRD proposal](../project/01-PRD.md).

## 1. Event-to-recipient matrix

| Canonical event | Recipient | Consent class | Link destination | Source-of-truth gate |
| --- | --- | --- | --- | --- |
| `auction.outbid` | Previous highest eligible bidder | Essential auction transaction | Accessible canonical lot detail | Subsequent bid accepted and prior leader genuinely outbid |
| `auction.won` | Recorded winner | Essential auction transaction | Restricted winner/order page | Single committed winner and settled close; not provisional UI timer |
| `order.created` | Buyer/winner | Essential order transaction | Authorized order details | Persisted order with authoritative fees/currency/shipping state |
| `order.fulfillment_updated` | Buyer and permitted seller | Essential order transaction | Authorized order details | Server-committed status change, de-duplicated per transition |
| `member.watch.reminder` | Member who explicitly watches auction | Optional product reminder | Accessible lot detail | Member watch permission, correct due window, current preferences |
| `marketing.campaign` | Explicitly opted-in member | Optional marketing | Safe landing page with unsubscribe | Valid current opt-in; exclude all who unsubscribed |

Do not send an outbid message for a rejected offer, an auction-won message before idempotent settlement, or a payment-success message solely from a browser callback.

## 2. English/Turkish plain-text templates

All variables are escaped for the output channel, length-limited and resolved server-side. No full bidder name, seller KYC, payment credential or private order identifier in public links.

### Outbid — `auction.outbid`

**EN subject:** You have been outbid on {itemTitle}

**EN body:** A new accepted offer is now leading the auction for {itemTitle}. Review the auction and its current end time before deciding whether to bid again. Your next offer is subject to the auction rules and eligibility checks. View auction: {auctionUrl}

**TR subject:** {itemTitle} için teklifiniz geçildi

**TR body:** {itemTitle} açık artırmasında yeni bir teklif öne geçti. Yeniden teklif vermeden önce güncel bitiş saatini ve açık artırma kurallarını kontrol edin. Yeni teklifiniz uygunluk koşullarına tabidir. Açık artırmayı görüntüleyin: {auctionUrl}

### Auction won — `auction.won`

**EN subject:** You won the auction for {itemTitle}

**EN body:** Your winning offer for {itemTitle} has been recorded. Review the order to see the authoritative payment and fulfillment instructions. Do not make a transfer outside the marketplace instructions. Order: {orderUrl}

**TR subject:** {itemTitle} açık artırmasını kazandınız

**TR body:** {itemTitle} için kazanan teklifiniz kaydedildi. Ödeme ve teslimat talimatlarını sipariş sayfanızdan kontrol edin. Platform dışından ödeme yapmayın. Sipariş: {orderUrl}

### Order created — `order.created`

**EN subject:** Order created for {itemTitle}

**EN body:** An order for {itemTitle} has been created. Your order page contains the current item price, applicable fees, taxes, shipping availability and next steps. If a charge is not yet known, it is labeled as pending rather than estimated as final. Order: {orderUrl}

**TR subject:** {itemTitle} siparişiniz oluşturuldu

**TR body:** {itemTitle} için sipariş oluşturuldu. Güncel ürün bedeli, geçerli ücretler, vergiler, teslimat bilgileri ve sonraki adımlar sipariş sayfanızdadır. Henüz belirlenmemiş tutarlar kesin tutar gibi gösterilmez. Sipariş: {orderUrl}

## 3. Delivery safety and deduplication

1. **Enqueue:** write a durable per-event row in the transaction that creates the authoritative domain state when feasible; use a stable `domainEventId`, `recipientId`, `channel=email` and versioned `templateKey`. A unique constraint on `(domainEventId, recipientId, channel)` prevents duplicate queue entries.
2. **Eligibility:** at enqueue **and send** time check current channel preferences and whether the event remains eligible. Required transactional notices are not suppressed by _marketing_ opt-out; optional categories require the appropriately scoped permission.
3. **Locale:** use persisted recipient locale `tr`/`en`, with explicit documented fallback to `en` for unsupported locales. Test Unicode and HTML escaping.
4. **URL:** generate on server from a configured allowlisted canonical application origin; do not include session tokens or private recipient data in URLs. Resolve authorization again on destination page.
5. **Retries:** exponential backoff with finite max attempts, dead-letter investigation and safe idempotency key. Retries must not regenerate a different event identity; for at-least-once external delivery, provider idempotency support or recipient-level suppression must be established before claiming exactly-once delivery.
6. **Audit:** store delivery status, sanitized provider code, attempt count, next attempt UTC, environment and release; restrict staff access. Avoid logging template payloads or full email addresses.
7. **Privacy:** transactional, marketing and watch reminder classes are separate; consent edits must take effect promptly, with an auditable source and policy version. Read the KVKK draft before adding tracking pixels or third-party marketing processors.

## 4. Acceptance test cases to implement

- Accepted offer A followed by higher valid offer B: A receives exactly one eligible outbid event; seller/self-bid/rejected offer yields none.
- Concurrent close retries: only the committed winner receives one `auction.won`, and no second winning order is created.
- Order created with unknown shipping/tax: localized copy links to authoritative order, not an invented total.
- Provider timeout on send: delivery key and content remain stable, retries are observable, duplicates suppressed where provider supports idempotency; verify failure behavior explicitly.
- Marketing opt-out changes while event is queued: no optional message sent; essential order notices still process under the applicable terms.
- Cross-account tampering and forged URL or locale: recipient derived from private server state, and destination authorization denies unrelated members.
- Test both EN and TR subjects, characters, screen reader/readability, plain text and safe HTML encoding.

**Completion rule for MT-029/060:** actual provider integration, transactional outbox enforcement, recipient isolation, versioned consent, EN/TR test coverage, controlled send/retry exercise and visible operator investigation trail. These copy samples are only a partial deliverable.
