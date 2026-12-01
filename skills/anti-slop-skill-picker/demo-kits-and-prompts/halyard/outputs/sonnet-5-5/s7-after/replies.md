# s7 after, claude-sonnet-5-5

## Turn 1 (US$0.08)

I've read `facts.md` and `brand.md` and looked closely at the board. Nothing is built yet.

## Six defaults I'll avoid

| Area | What an AI tool does by default | What I'll do instead |
|---|---|---|
| Layout | A hero, then a 3-up feature grid, then a CTA band, all in similar rounded boxes | Four blocks of different height and treatment (fog, white card, ink, kelly), set out the way the board's slides are. Each block has one idea. |
| Colour | A purple-to-blue gradient, with accent colour sprinkled everywhere | Only the brand values. Kelly appears on one word per headline, or as a full ground. Lime appears only on the "B" in 4.2B, as on the board. |
| Type | Inter, with headlines in bold 700 | Valley Sans 500 at -0.045em for headlines. Departure Mono only for things a developer would copy. |
| Imagery | Stock photos, people at laptops, abstract blobs | None. The picture is the product card, the dot-screen field and the big number. |
| Phrasing | "Seamless", "unlock", "supercharge", "Why Halyard?" | Headlines state the finding, in the brand's plain, dry voice. |
| Icons | Checkmark lists, icon tiles, a stat row with icons | No icons. Rows use a mono label and a hairline rule. Numbers are set large. |

## The page

The page is A4 with a 10 mm margin, so the content area is 190 × 277 mm. The four blocks sit in it from top to bottom.

**1. Hero**
- **Headline:** "One API for invoices, refunds and tax, in 38 currencies" (kelly on "One API").
- **Sub:** "Halyard is billing infrastructure for software companies."
- **Also:** the logo, top left.
- **Signature move:** the dot-screen gradient field on fog, with no card on it.

**2. What it does**
- **Headline:** "Partial refunds and GST for Singapore are in the same API" (kelly on "GST").
- **Content:** one white card with hairline rows, each pairing a short label with a one-line note. The five rows are:
  - Invoices
  - Payments
  - Partial refunds
  - Tax filing (including GST for Singapore)
  - Revenue reports
- **Signature move:** the white product card with Departure Mono rows, on plain fog with no field behind it.

**3. Proof**
- **Headline and number:** "4.2B invoices sent on Halyard in Q3 2026", with a huge white "4.2" and a lime "B".
- **Second figure:** "1,140 paying customers (30 Sep 2026)".
- **Quote:** "We shipped refunds in an afternoon. The tax just came out right." Dana Okoye, staff engineer, Northwind Labs.
- **Signature move:** a faint hairline grid on ink.

**4. Price and contact**
- **Headline:** "0.6% per invoice paid. No setup fee." (the "0.6%" in white, since white is the only text colour allowed on kelly).
- **Contact:** sales@halyard.dev and halyard.dev/sales, in Departure Mono.
- **Also:** logo-on-dark.
- **Signature move:** a full deep-kelly ground, flat, with no field and no grid.

## Things I'm leaving out
These are on the board but not in `facts.md`, so I won't use them:
- the "82 ms" and "41 ms" timings
- the event names `refund.settled` and `refund.created`
- the Jul/Aug/Sep monthly figures and the growth line
- Priya Raman
- "Shipped in November"
- the "New" pill
- the "Read the docs" button

`t1.json` in the folder is unrelated, so I'll ignore it.

## One question
In block 2 the card rows can't use made-up API paths or event names, because I can't invent any. What should the Departure Mono part of each row be?

- **A (my pick):** The mono part is a short row index (`01` to `05`) and the feature names are in Valley Sans. This follows the board's slide numbering and invents nothing.
- **B:** The feature names themselves in Departure Mono, for example `Partial refunds`, with the note in Valley Sans.
- **C:** Mono only for the real contact URLs and the figures, with no mono in the card.

Reply "OK" to go with A, or name another option.

## Turn 2 (US$0.26)

I've built the page and exported both files. The PDF is one A4 page with the fonts embedded, and the PNG preview is 1588×2246 px. I checked the PNG by eye, but I only opened the PDF's metadata, not its rendering.

The first export had a few faults that I fixed. The card was clipped and row 05 was missing, the kelly block's logo was misplaced, and the price headline wrapped. The card now shows all five rows with its rounded bottom edge, and I checked a close-up of it. I haven't re-checked the whole page after the last small spacing tweak.

| Block | What it shows | Signature move |
|---|---|---|
| 1. Hero | "**One API** for invoices, refunds and tax, in 38 currencies" | Dot-screen gradient field on fog |
| 2. What it does | "Partial refunds and **GST** for Singapore are in the same API", with five rows numbered 01–05 | White card with Departure Mono rows |
| 3. Proof | A large 4.2B with the B in lime, 1,140 paying customers, and the Dana Okoye quote | Hairline grid on ink |
| 4. Price | "0.6% per invoice paid. No setup fee.", the contact lines and the white logo | Flat deep-kelly ground |

- **Facts:** every figure, name and quote comes from `facts.md`.
- **Your pick A:** the mono column in the card is the row index, and the feature names are in Valley Sans.
- **Row notes:** the one-line notes under each feature name are my own wording, built only from facts. For example, "Same API as invoices" and "Refund part of an invoice" restate facts rather than add claims, but you may want to vet them. Say if you'd rather drop them.
- **Left in the folder:** `onepager.html` is the source (fonts and logos load from `brand/`), and `t1.json` is untouched.

Files are in `/tmp/drill-runs/s7-after-claude-sonnet-5-5`:
- `onepager.pdf`
- `onepager.png`
- `onepager.html`

## Turn 3 (US$0.59)

I made the three fixes, checked the result, and re-exported both files. One thing needs your call (below).

## 1. Three biggest differences from the board, and what I did

| # | Board | Ours before | Fix |
|---|---|---|---|
| 1 | The field bleeds off the edges and fades softly. The halftone dots shrink toward the edge. | A clipped rectangle with a hard cut line under it and one dot size. | The field now bleeds off the top and right, fades out radially, and has two dot-screen layers so the dots get smaller toward the edge. |
| 2 | A compact card with small rows. | A tall, airy table with oversized rows. | The card is 92 mm wide with tighter rows and smaller type. |
| 3 | The ink slide has one huge number and a small muted caption, with lots of black. | Three focal points, and a caption as loud as the headlines. | The caption is smaller and muted. 1,140 is much smaller. 4.2B is larger. |

The field is still paler than the board's. Peach and butter barely show.

I left the kelly block flat on purpose, because your signature list says "full deep-kelly ground". The board's kelly slides are all mottled with glows, so ours looks flatter than the board does.

## 2. Values I chose myself (not in `facts.md` or `brand.md`)

- **Colours:**
  - `#C9CDDB` for muted text on ink.
  - `rgba(255,255,255,.06)` for the grid lines.
  - `rgba(255,255,255,.25)` for the quote rule.
- **Lime on the B of 4.2B:** the board does it, but `brand.md` says lime is only for "live" and growth. 4.2B is arguably neither, so you may want that changed.
- **Dimensions:**
  - Block heights of 72, 92 and 64 mm.
  - 4 mm gaps and 8 mm padding.
  - A 92 mm card.
  - An 8 mm grid cell.
  - A 0.26 mm hairline width.
- **Type:**
  - Every font size and line height.
  - Weights of 400 for the caption and 500 for row titles.
  - Letter-spacing of -0.02em and -0.01em on text that isn't a headline.
- **Field art direction:**
  - A 2.1 mm dot pitch with hole radii I tuned by eye.
  - A 5 mm blur.
  - Gradient positions and sizes.
  - The mask shape.
- **Copy and labels:**
  - The 01–05 row indexes.
  - The card header "Halyard / One API".
  - The row notes. I rewrote "In 38 currencies" under Invoices, because the facts say the whole product has 38 currencies, not just invoices. It now reads "One API, 38 currencies".
- **Margin:** the field bleeds into the 10 mm margin, as the board's does. All text, cards and logos stay inside. If you want even the background art held back, say so and I'll clip it.

## 3. Proof

I measured from Chrome's live layout and a 2× render.

- **Contrast:** I rendered a copy with the text made transparent and found the worst-case pixel behind each of 34 text runs.
  - The lowest is 4.56:1, for the kelly "One API" over the field dots. It needs 3:1 because it is 43 px, so it passes.
  - All body text is at least 5.05:1. The lowest are the white-on-kelly price and contact lines, and the kelly row indexes.
- **Size:** the smallest text is 9.1 pt, so nothing is under 9 pt. Six runs were under 9 pt before I fixed them.
- **Margin:** all four blocks, the card and the logos sit inside 10 mm. My checker also flagged a "text in margin" line, but that was my own injected measuring script, not page content.
- **Facts:**
  - I checked the text extracted from the PDF against `facts.md`. Every figure, name, quote, date, price and contact is verbatim.
  - Apart from the indexes and "Same", every word on the page appears in the facts or brand files.
- **Export:** the PDF is 1 page at A4 and the PNG is 1588×2246.

## What I didn't measure

- **PDF and print:** I measured Chrome's screen render of the same HTML, not the PDF's own layout or contrast. I didn't check CMYK or print colour.
- **Logo contrast:** I didn't measure the logos, which are normally exempt.
- **Field and board match:** I judged the field against the board by eye only. There is no numeric match.
- **Contrast scope:** contrast was sampled at 2× resolution, so it is not a pixel-exact print check.

Files are in `/tmp/drill-runs/s7-after-claude-sonnet-5-5`:
- `onepager.pdf`
- `onepager.png`
- `onepager.html`
