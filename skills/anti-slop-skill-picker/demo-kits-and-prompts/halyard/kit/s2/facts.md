# Halyard partial refunds: launch facts (use only these)

Product: Halyard, billing infrastructure for software companies.
Feature: partial refunds. Launched 12 September 2026.

What it does
- Refund any line of an invoice, or part of a line, instead of the whole invoice.
- One API call: POST /v1/refunds with the invoice id and the line items.
- Webhooks fire as it happens: refund.created, then refund.settled.
- Tax and credit notes are recalculated for you, in all 38 currencies Halyard supports.

Real numbers (Halyard product data, 30 Sep 2026)
- Median time from API call to refund.settled: 82 ms (p95: 410 ms)
- 23% of active accounts used partial refunds in the first three weeks

Price: included in every Halyard plan. No extra fee.
Calls to action: Read the docs at docs.halyard.dev/refunds. Talk to sales at halyard.dev/sales.
