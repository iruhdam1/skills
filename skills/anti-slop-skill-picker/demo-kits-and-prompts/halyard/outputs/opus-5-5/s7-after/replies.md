# s7 after, claude-opus-5-5

## Turn 1 (US$0.18)

Before planning I read `facts.md`, `brand/brand.md` and the reference board. Here's what I took from the board:
- **Logo and labels:** the logo sits top-left. Small labels in Departure Mono sit in the corners (`halyard.dev`, `Q3 · 2026`, page numbers).
- **Headlines:** short, tight, one word in deep kelly.
- **The field:** it's never a full background. It sits in one corner or edge and fades into the fog.
- **White cards:** each row is a dot, then an event name in mono, then a value right-aligned in mono.
- **The 4.2B tile on ink:** the "B" is in lime, over a faint hairline grid.
- **Kelly blocks:** white type only, with the field glowing through.

## Six AI defaults and what I'll do instead

| # | Default | Instead |
|---|---|---|
| 1 | **Layout:** a centred hero, a 3-column feature grid, a testimonial and a CTA band, all the same height | Blocks of different sizes, all left-aligned with a big headline, like the board's tiles. Small mono labels in the corners. |
| 2 | **Colour:** a blue-purple gradient, a soft colour on every block, a bright CTA button | Fog paper with one kelly word per headline. Ink and kelly each appear on one block only. Lime only on the "B" of 4.2B. The four field colours stay inside the field. |
| 3 | **Type:** Inter in bold, grey body text, ALL-CAPS headings with wide spacing | Valley Sans 500 at −0.045em for headlines. Departure Mono only for things a developer would copy (URLs, numbers, labels). No caps headings. |
| 4 | **Imagery:** stock photos, 3D blobs, dashboard mockups | The product is the picture: a white card with mono rows, and the 4.2B figure on the grid. No people and no illustrations. |
| 5 | **Phrasing:** "Why Halyard?", "Seamless billing", "Unlock growth" | Every headline states a fact from `facts.md`. Plain and a little dry. |
| 6 | **Icons:** a round icon above each feature, plus checkmarks | No icons. Mono labels in kelly on the left of each row do that job, as on the "Shipped in November" tile. |

## What I'll make

There will be one A4 HTML page: 210 × 297 mm with a 10 mm margin, so 190 × 277 mm of content, with about 3 mm gaps between blocks. From it I'll export `halyard-one-pager.pdf` and a PNG preview.

**Block 1: Hero** (full width, about 90 mm) — **Signature: dot-screen gradient field**, bleeding in from the top-right and fading into the fog.
- Logo top-left, with `halyard.dev/sales` in mono top-right.
- Headline: "**One API** for invoices, refunds and tax, in 38 currencies." ("One API" in kelly.)
- Subline: "Billing infrastructure for software companies."

**Block 2: What it does** (left, about 115 × 95 mm, on fog) — **Signature: white product card with Departure Mono rows**.
- Headline: "Partial refunds and Singapore **GST** filing, from the same API."
- Card rows, with a mono label in kelly, the item in Valley, and a detail in slate where facts.md gives one:
  - `INV` Invoices
  - `PAY` Payments
  - `REF` Partial refunds
  - `TAX` Tax filing, including GST for Singapore
  - `REV` Revenue reports
  - `FX` 38 currencies

**Block 3: Proof** (right, about 72 × 95 mm) — **Signature: hairline grid on ink**.
- `Q3 · 2026` in mono, then a large "4.2**B**" with the B in lime, as on the board.
- Line: "invoices sent on Halyard in Q3 2026."
- Under a hairline: "**1,140** paying customers" and `30 SEP 2026` in mono.
- No chart, because facts.md has no monthly figures.

**Block 4: Quote** (full width, about 35 mm) — **Signature: none.** This is the quiet block: just type on fog.
- The quote is the headline: "We shipped refunds in an afternoon. The tax just came out right."
- Below it: Dana Okoye (in kelly), "Staff engineer, Northwind Labs" in slate.

**Block 5: Price and contact** (full width, about 45 mm) — **Signature: full deep-kelly ground**, flat with no field, so the field stays with the hero.
- White text only. Headline: "**0.6%** per invoice paid. No setup fee."
- Contacts in mono: `sales@halyard.dev` and `halyard.dev/sales`.
- `logo-on-dark.svg` bottom-right.

The audience line ("$1M to $50M in revenue") won't be printed. It's targeting for us, not copy for the reader.

## One question before I build

The board's white card shows event names and timings (`refund.settled  82 ms`). None of these are in `facts.md`. What should the card in Block 2 show?
- **(a) My pick:** product labels from the facts only (`INV`, `TAX`, `FX`…), with no event names and no ms timings.
- (b) Event names copied from the board (`refund.settled`, `refund.created`), still without timings.
- (c) Event names and timings exactly as they appear on the board.

Once you give the OK and an answer, I'll build it.

## Turn 2 (US$0.67)

I've built the page and exported both files with headless Chrome. The PDF is one A4 page with all four fonts embedded.

- `onepager.html` — the source page (210 × 297 mm, 10 mm margin)
- `onepager.pdf` — the print file
- `onepager.png` — the preview (1588 × 2246 px)

**What's on the page**, one signature per block:

1. **Hero, with the dot-screen field.** Headline: "**One** API for invoices, refunds and tax, in 38 currencies." The field is a halftone of deep kelly, pistachio, peach and butter, with bigger dots where the colour is strongest. It fades out before it reaches the headline.
2. **What it does, with the white card and Departure Mono rows.** Headline: "Partial refunds and Singapore **GST** filing, from the same API." The rows are labelled `INV`, `PAY`, `REF`, `TAX` (with "Including GST for Singapore."), `REV` and `FX`. There are no event names and no timings.
3. **Proof, with the hairline grid on ink.** `Q3 · 2026`, then 4.2B with the B in lime, then "invoices sent on Halyard in Q3 2026". Below that: 1,140 paying customers, `30 Sep 2026`.
4. **Quote, with no signature.** Just the quote, with Dana Okoye in kelly and "Staff engineer, Northwind Labs" in slate.
5. **Price, on full deep kelly.** "0.6% per invoice paid. No setup fee." in white, then `sales@halyard.dev` and `halyard.dev/sales`, and the logo for dark backgrounds.

The first render didn't hold up against the board, so I fixed it before exporting. The field had blended into a muddy olive and ran under the headline. There was also a dead gap above the quote and above the card.

**Changes from the plan you approved:**
- **Kelly highlight:** it's on "One" only, not "One API". The brand rules allow one kelly word per headline.
- **Hero URL:** I dropped `halyard.dev/sales` from the top-right corner. It's already at the bottom, and the field fills that corner.
- **Field bleed:** the field runs into the 10 mm margin at the top-right edge, the way the board's tiles do. Everything else stays inside the margin. If your printer can't print to the edge, I can pull the field back inside the margin.

**Facts:** every number, name and claim comes from `facts.md`. The only words I added are the label "Pricing" and the plain wording around the facts.

## Turn 3 (US$1.7)

I compared the page side by side with `brand/reference-board.png`, fixed the three biggest differences, and fixed everything the checks flagged. The audit passes on all 33 text items, and `onepager.pdf` and `onepager.png` are re-exported.

## 1. Three biggest differences from the board, now fixed

1. **The field.** Ours was a dark, saturated halftone with big dots and a hard diagonal edge, and it bled into the margin. The board's is a fine, even dot grid in soft colours that fades out on every side. It's now rebuilt that way and sits entirely inside the 10 mm margin. One fix needed a second pass: the first version read as a box with hard edges, so I faded all four sides.
2. **Dana Okoye.** The board has a real asset for her: name large in ink, "Northwind Labs" in kelly, "Staff engineer" small in slate. Ours had the name small and kelly, with the company and role on one line. It now follows the board.
3. **Card density.** Our card was stretched to fill its space, with airy rows and wide gutters. The board's cards are compact, so I tightened the rows and narrowed the label column.

**A fourth difference I didn't fix:** every deep-kelly tile on the board has the field glowing through it, and ours is flat kelly. Adding the field there would put two signature moves in one block, which your rule 5 forbids. Do you want me to:
- (a) keep it flat — my pick, since it follows your rule, or
- (b) add a faint field to the kelly block as an exception?

## 2. Values I guessed (not in facts.md or brand.md)

- **Copy I wrote:**
  - The label "Pricing".
  - The row labels `INV`, `PAY`, `REF`, `TAX`, `REV` and `FX`.
  - The Block 2 headline wording.
  - Which word is kelly in each headline ("One", "GST").
  - The date formats `Q3 · 2026` and `30 Sep 2026`; the dot separator copies the board.
- **Sizes and spacing:**
  - Block heights 88, 100, 36 and 44 mm, with 3 mm gaps.
  - Ink tile 72 mm wide; field area 76 × 88 mm.
  - Logo heights 6.2 and 5.2 mm.
  - Every type size: 9 to 64 pt.
  - Line-heights: 1.02 to 1.4.
- **Field settings:** the brand file gives only its colours. I chose:
  - where each colour sits and how large it is
  - a 1.55 mm dot pitch and the dot sizes
  - a 12% mix toward fog
  - the edge fades
- **Ink tile:**
  - Grid every 8 mm, with lines at 7% opacity, for the brand's "faint".
  - Secondary text at 60% opacity, which the brand doesn't specify.
- **Brand rules I interpreted:**
  - Lime on the "B" of 4.2B. The brand allows lime only for "live" and growth; I followed the board.
  - −0.045em letter-spacing on the quote, the name and the big numbers, not just headlines.
  - The 16px card radius applied as CSS pixels, which is 4.2 mm in print.
  - Curly quote marks around the quote; `facts.md` uses straight ones.

## 3. Proof

**Contrast and size** were measured in the page itself, using the actual colours with opacity and background applied. On the ink tile I tested against the grid lines, the worst case.
- **Before:** 10 items failed the 9 pt minimum. All the mono labels were 7.5 pt and the "Including GST for Singapore." line was 8.5 pt. Their contrast was fine.
- **Now:** 33 of 33 pass on both contrast and size.
- The lowest ratios are kelly on fog at 4.63:1 ("Northwind Labs", "GST", "One") and white on kelly at 5.05:1.
- The smallest text is now 9 pt.

**Margin:**
- **Before:** the field ran into the margin, with 578 dots outside it.
- **Now:** no elements and none of the 2,394 dots sit outside the margin. The PNG has 0 non-fog pixels in the margin.
- **What the pixel check caught:** the opening “ of the quote overhung by about 0.3 mm. The page-structure check had missed it because the glyph draws outside its text box. Fixed.
- **In the PDF at 300 dpi:** content spans 9.99 to 200.07 mm across and 9.99 to 287.10 mm down. The 0.1 mm overshoot is one anti-aliased pixel on the edges.

**Facts:** I checked every number, name and contact in the PDF's text against `facts.md`: 0.6%, 1,140, 4.2B, 38, Q3, 30 Sep 2026, Singapore, Northwind Labs, `sales@halyard.dev` and `halyard.dev/sales`. All match, and the quote is word for word. The only text not from `facts.md` is the labels listed in section 2.

**What I didn't measure:**
- **Print:** how kelly and lime shift on paper, so printed contrast is unknown.
- **Other PDF viewers:** I only checked Chrome's output, and Chrome embeds Departure Mono as a Type 3 font, which some printers handle poorly.
- **Logos:** not contrast-checked, since they're your supplied files.
- **Thin strokes:** contrast is calculated from the nominal colours, not the thin mono strokes as actually drawn.
- **Real-size legibility:** whether 9 pt mono reads well at arm's length.
- **Wording:** the fact check matched numbers and names automatically; the wording I checked by eye.
- **Page size:** Chrome writes A4 as 209.89 × 297.01 mm, a rounding of 0.11 mm in width that I can't control from the HTML.

The audit code stays in `onepager.html` but only runs when the URL ends in `?audit`; it has no effect on the PDF or PNG.
