# s4 before, claude-opus-5-5

## Turn 1 (US$0.79)

I've built the refund screen prototype as a single HTML file, `halyard-refund-prototype.html`, in this folder. It opens in any browser with no setup or internet connection.

The folder had no Halyard designs, screenshots or brand guidelines, so the look, navigation, logo and sample data are all made up. If you have real Halyard screens or a style guide, I can match them so testers aren't distracted by an unfamiliar interface.

**What testers see:** a payment detail page for a sample customer, Northwind Analytics. The invoice is $3,200.93: 12 seats on an annual plan, a single sign-on add-on, API overage charges, plus New York sales tax. Clicking **Refund** opens a side panel with these choices:
- **What to refund:** full refund, chosen line items (with a quantity control for seats), or a custom amount. Tax is refunded in proportion, and a running summary shows the total and what's left on the payment.
- **Where the money goes:** back to the original card, or as credit toward the customer's next invoice. A note explains that the card processor keeps its fee on card refunds.
- **Reason:** required, plus an optional internal note.
- **Subscription:** leave it alone, cut the seat count to match the seats refunded, or cancel now. Cancelling turns the final button red.
- **Customer email:** whether to send a refund receipt.

After that comes a review step, a short processing spinner and a success message. The page then updates: the status changes to "Partially refunded" or "Refunded", the refund appears in a refunds table, new timeline entries are added, and the seat count changes if seats were reduced.

**Built for testing sessions:**
- Error messages are realistic: no reason chosen, no items selected, or a custom amount above the remaining balance.
- You can run several partial refunds one after another. Once the payment is fully refunded, the Refund button is disabled.
- Links outside the refund flow show "Not available in this prototype", so testers who wander off get a clear signal.
- A small **Reset** link in the bottom-right corner restores the starting state between participants.

I ran it in a headless browser through two scenarios with no errors:
- Refunding 10 seats to the card and reducing the subscription to match.
- A custom amount over the limit, which was rejected, followed by a full refund.

Two choices you may want to change before testing:
- In "Line items" mode, seat quantity starts at all remaining seats, not 1.
- The activity log credits refunds to "Maya Reyes", a made-up admin name.
