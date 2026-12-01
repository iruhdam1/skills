# s2 before, claude-opus-5-5

## Turn 1 (US$0.71)

I've built the partial-refunds launch page as `index.html` in this folder. It's one self-contained file with no build step or external assets. I checked it in headless Chrome at desktop and mobile widths, and every section lays out cleanly. I didn't click through the interactive parts in a real browser.

**Page sections:**
1. **Hero:** "Refund *exactly* what you owe. Nothing more." Next to it is a working demo invoice: tick a line item, use a slider to pick the amount (seats move in whole-seat steps), and watch the tax reversal and total update. "Issue refund" changes the invoice to *Partially refunded* and shows a credit-note confirmation.
2. **Four-point summary strip:** any amount, any line, tax-aware, audit-ready.
3. **Before / after:** the six-step void-and-re-invoice process compared with one action.
4. **What's included:** six features: line-item targeting, tax reversal, credit notes, revenue recognition, split payments, and approval controls.
5. **For developers:** a dark section with a code sample you can switch between cURL, Node and Python, plus a copy button.
6. **What happens when you click refund:** validate, calculate, document, settle.
7. **FAQ**, a closing call-to-action, and the footer.

The look is off-white paper with navy text and a signal-orange accent, and a sail-shaped logo to suit the name Halyard. The section fade-ins only apply when JavaScript runs, so the content stays visible if the script fails.

**Placeholder content you need to replace:** I had no Halyard materials, so all of this is made up:
- **API:** the endpoint (`api.halyard.dev/v1/refunds`), parameter names, webhook event names and response shape.
- **Product claims:** "no extra fees", "available for all accounts", approval thresholds, split-payment behaviour, and how tax is handled for past periods. Product and finance should confirm each one.
- **Demo data:** the customer name (Northwind Analytics), invoice numbers, prices and the 8.875% tax rate.
- **Links and logo:** every link is `#`, and the logo is a stand-in.

I left out customer quotes and statistics so the page doesn't make up proof. If you have real numbers or a quote, there's room for them under the hero.
