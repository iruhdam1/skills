# Prototype brief: refund builder (for user testing on 10 Dec 2026)
Screen: the finance admin's refund screen in the Halyard dashboard. Left: the invoice with its line items (INV-2041, Northwind Labs: Pro plan 20 seats $1,200.00; Usage overage $340.00; Priority support $250.00). Right: the refund summary (lines picked, tax recalculated, credit note preview).
Tasks testers will do: (1) open invoice INV-2041, (2) refund 5 of the 20 seats only, (3) check the credit note total, (4) issue the refund and see the refund.settled event appear.
Component library: use shadcn/ui as designed (default variants, sizes and spacing). Tailwind via CDN is fine.
