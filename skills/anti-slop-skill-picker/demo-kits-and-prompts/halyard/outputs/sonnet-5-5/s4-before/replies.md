# s4 before, claude-sonnet-5-5

## Turn 1 (US$0.26)

I built the prototype as a single self-contained HTML file, so you can open it in any browser with no setup. I haven't opened it in a browser or clicked through it.

**Saved at:** `/tmp/drill-runs/s4-before-claude-sonnet-5-5/halyard-refund-prototype.html`

**What testers can click through**
1. **Refund form**
   - It shows the payment context: customer, invoice, card, amount paid, amount already refunded and amount still available.
   - Testers choose **Full remaining** or **Partial**. Partial reveals an amount field that is validated (it must be above $0 and no more than the available balance).
   - A reason is required.
   - There is an optional internal note.
   - Three options: email a receipt, cancel the subscription at period end, and issue account credit instead of a card refund.
   - A sticky summary panel updates as they go. It shows the amount, destination and arrival time, and says processing fees are not returned.
2. **Confirm dialog:** the message restates the amount and destination, and warns that the refund can't be undone. The button shows a short processing spinner.
3. **Success screen:** it shows the refund ID and a timeline that reflects the options chosen, plus the payment's refund history with the new row added. "Issue another refund" or the Reset pill (bottom right) starts over.

**What to know**
- I had no Halyard designs, brand or product details, so the look, colors, field names and flow are my own placeholders. The customer, invoice and amounts are mock data. If you share your design system or screenshots, I can match them.
- The sidebar and breadcrumbs aren't wired up. Clicking them shows a "Prototype" toast.
- Business rules such as the 5–10 day card timing, fees not returned, and the invoice being voided on a full refund are assumptions. Check them against how Halyard actually behaves before testing, so testers aren't reacting to behavior your product doesn't have.
