# s5 after, claude-sonnet-5-5

## Turn 1 (US$0.07)

I've read facts.md, brand.md, metrics.csv and the reference board. Nothing is built yet.

## Six defaults I'll avoid

| Default | What I'll do instead |
|---|---|
| **Layout:** a dashboard grid of KPI tiles with a chart under each | One chart per 1600×900 frame. The headline is large and the chart takes most of the frame. |
| **Colour:** blue/purple gradients, a rainbow series palette, a drop shadow on everything | Only brand tokens. Fog, ink and deep kelly each carry one chart, and lime appears only for growth. |
| **Type:** Inter or Roboto with default bold titles | Valley Sans 500 at -0.045em for headlines. Departure Mono for every number a developer might copy, such as axis values and row values. All loaded with @font-face from brand/fonts. |
| **Imagery:** stock photos, glossy 3D, a gradient blob | None. The chart is the picture. The only decoration is a signature move from the board, and only one per chart. |
| **Phrasing:** topic titles ("ARR Over Time"), hype ("Record growth!"), and a chart footer that restates the headline | Headlines state the finding. The voice is plain and dry. One accent word per headline, as the board does. |
| **Icons:** arrows, trophies, sparkles, rounded-corner emoji badges | No icons. The Halyard logo goes top left, as on the board, and a small mono `live` or `2026-09` label where it fits. |

## The three charts

**1. "ARR climbed $0.4M–$0.5M every month, to $8.4M"**
- The accent word is the one that carries the finding.
- **Chart:** a line of `arr_usd` for Apr–Sep 2026, with six points and mono axis labels.
- **Signature:** a hairline grid on ink, like the 4.2B card. The line is lime because it is growth.
- This is the "held steady" finding: the monthly gain stays in a narrow band.

**2. "Logo churn rose every month, to 1.4%"**
- **Chart:** six rows on a white card, one per month, each with the Departure Mono month, a bar, and the value (0.9, 1.0, 1.1, 1.2, 1.3, 1.4).
- **Signature:** a white product card with Departure Mono rows, on a plain fog ground, like the `refund.settled` card. The bars are ink or kelly, not lime, because churn is not growth.

**3. "Partial refunds reached 23% adoption in September, after the 12 Sep launch"**
- **Chart:** one large mono 23% with a single bar at 23 against a 0–100 scale.
- **Signature:** a full deep-kelly ground with white text and `logo-on-dark.svg`, like "Shipped in November". I'll leave the dot field out so it stays one move.

Each page frame carries the logo, and all numbers are read from metrics.csv by script. The HTML page has the three charts in order, and each is exported to PNG at 1600×900.

**Two things to know**
- There's a stray `t1.json` in the folder. I'll ignore it.
- In metrics.csv, `partial_refunds_adoption_pct` is blank for Apr–Aug and 23 only for Sep. A blank means no data, not zero.

## One question

How should chart 3 handle the "jump", given there is only one data point?

- **A (my pick):** Show the single 23% and say "reached 23% adoption in September, after the 12 Sep launch". It claims nothing about a before-and-after change, because the CSV has no earlier values.
- **B:** Plot Apr–Aug as empty "no data" slots next to Sep at 23. This shows the gap honestly but makes the chart mostly empty space.
- **C:** Drop chart 3 until earlier adoption numbers exist.

Tell me A, B or C, or any changes to the plan, and I'll build it.

## Turn 2 (US$0.24)

The three charts are built and saved in `charts/`. I opened each PNG after exporting and checked it. The first render had a clipped axis label on chart 1 and an orphaned "1.4%" on chart 2, and I fixed both.

- `index.html`: the single page, with the three charts stacked. The fonts load by `@font-face` from `charts/fonts/`, and the logos sit beside the page.
- `chart-1.png`, `chart-2.png`, `chart-3.png`: each is 1600×900, exported from headless Chrome.

| Chart | Headline | Signature move |
|---|---|---|
| 1 | "ARR climbed $0.4M–$0.5M every month, to $8.4M" | Hairline grid on ink. The line is lime because it shows growth. |
| 2 | "Logo churn rose every month, to 1.4%" | White card with Departure Mono rows, on fog. The latest bar is kelly. |
| 3 | "Partial refunds reached 23% adoption in September, after the 12 Sep launch" | Full deep-kelly ground, with white text only. |

- **Data:** every number comes from `metrics.csv`, read by a script at build time. That includes the $0.4M–$0.5M range, which is the min and max of the month-to-month ARR changes. The script stops if churn isn't rising every month, or if adoption isn't a single September value.
- **Text:** the only words beyond the headlines are the column names, the month labels, and the source line "Halyard finance export and product data, 30 Sep 2026" taken from facts.md.
- **Chart 3:** I went with option A, so it shows the single 23% and doesn't plot Apr–Aug as zero. It says "after the 12 Sep launch" but doesn't say adoption "jumped", because the CSV has no earlier values to compare against.
- **Bars in chart 2:** they start at zero, so the rise looks modest. That reflects 0.9 to 1.4, and I didn't exaggerate it.
- **Build script:** it's at `/tmp/build/build.py`, outside the deliverables folder. Tell me if you'd like it copied in so you can rerun it next month.

## Turn 3 (US$0.59)

All three audits pass on the final PNGs, which are still 1600×900. The charts, HTML, fonts and logos are in `charts/`, and I re-screenshotted every chart after the last change.

## 1. Biggest differences from the board, and the fixes

1. **Big-number type.** The board's hero figure is Valley Sans. Mine put 23% in Departure Mono, which reads as pixel art. It's now Valley Sans 500 at 230px, as the board's "4.2B" is.
2. **Chart 1 was a boxed chart.** The board's ink tile has the green area running to the frame edge, with no y-axis and no ringed points. Its labels are small mono along the bottom. Mine now follows that: the area bleeds to the bottom, the axis is gone, and the point rings became small lime dots. The labels are month over value, in mono at the bottom.
3. **The card was heavier than the board's.** The board's card has a dot before each mono row name, with light grey values. I replaced the thick black bars with 8px bars, added the dot, and made the values slate. The source line was mono prose, so it is now Valley Sans.

**Not fixed: chart 3 has no gradient field.** Every kelly tile on the board has the dot-screen field in it. You asked for one move per chart, and a flat kelly ground was your own listed move. Flat kelly will look plainer than the board, and I kept it. You could instead use the field on chart 3 and drop the flat ground.

## 2. Values I guessed (not in facts.md or brand.md)

- **Layout:** 1600×900 frames, 120px margins, 72–76px headline size, the 230px big number, 18–30px label sizes, and the 8px bar and 28px meter heights.
- **Chart 1:** a 0–$9M scale with a baseline at 0, a 3px line, and 5px dots.
- **Background grid:** 50px cells at 7% fog opacity. The board's grid is "faint", and I picked the numbers.
- **Chart 2:** bars scaled to the maximum value, 1.4.
- **Chart 3:** the 0–100% scale on the meter.
- **Colour:** the area gradient runs from kelly to ink. I used only brand hexes, and I removed my earlier off-palette grey `#9aa0b4`.
- **Wording:** "Logo churn, monthly", "adoption" and "reached" are my phrasing.

## 3. Proof

- **Contrast:** 39 of 39 text elements pass, with no failures. I sampled the background pixels behind each text box in the final PNGs. The lowest large-text ratio is 4.63:1 (kelly on fog, 72px; the bar is 3). The lowest body-text ratio is 5.05:1 (white on kelly, 20px; the bar is 4.5).
- **Data:** all 6 chart-1 points, converted back from their drawn position, match `arr_usd` exactly, and the labels match. All 6 chart-2 bar widths and labels match `logo_churn_pct`. The chart-3 bar is 23, which is the only non-blank adoption value.
- **Facts:** every number on the three charts traces to `metrics.csv` or facts.md. The derived $0.4M and $0.5M are the min and max of the monthly ARR changes. I also read every string against facts.md, and nothing from outside it appears.

**What I didn't measure**
- Contrast of the lime line and the kelly-to-ink gradient against the background. These aren't text, so the 4.5:1 and 3:1 text thresholds don't apply, but I didn't check them against any graphics threshold.
- The `index.html` page layout in a normal browser window. Only the `?only=n` frames were rendered and checked. The scale-to-fit view in a normal browser window was not tested.
- The page in any browser other than Chrome.
- Whether the lime-on-ink headline accent follows the rules in brand.md. The board uses lime on ink, so I followed it, but that's a judgment call.
- Whether the side-by-side comparison with the board is a faithful match overall. I compared by eye.

The audit scripts are in `/tmp/build/` (`build.py` and `verify.py`).
