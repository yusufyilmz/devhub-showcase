# Pilot winner checkout

1. Win an auction by bid and open **View order** from the archived lot. Repeat with Buy Now. The same order should appear in **My account**, under **Purchases**.
2. Simulate a decline. Confirm the order remains awaiting payment and offers a retry. Simulate a successful payment and reload. Confirm the order is paid.
3. Repeat the successful payment or submit it from two tabs. Confirm there is one successful attempt and only one order.
4. Open the order URL as the seller and as an unrelated signed-in member. Both should receive a 404. Sign in as the original winner and confirm the order remains accessible.
5. Confirm the pilot checkout displays that no money is charged. A simulated payment does not create a completed sale or unlock ratings. The cost table shows the saved price, commission, shipping, and tax, including a zero line. A missing snapshot shows only the recorded total.
6. Check paid, preparing shipment, shipped, delivered, completed, disputed, cancelled, and refunded. Each state names what is recorded. A dispute is not a refund, a shipment is not a delivery, and a provider payment does not say the pilot simulated it.

## Fee breakdown checks

Compare the checkout breakdown with the buyer’s purchase history and the seller’s sales history. For zero-fee pilot orders, both totals should equal the item price. A later change to an auction’s fee inputs should have no effect on the order.

The snapshot supports seller-paid commission and buyer-paid shipping and tax as a proposed fee allocation. Keep the pilot inputs at zero until the product owner approves the allocation and amounts. Commission rounds half up to the nearest kuruş. Shipping and tax are explicit amounts in kuruş. They are not calculated tax rates.
