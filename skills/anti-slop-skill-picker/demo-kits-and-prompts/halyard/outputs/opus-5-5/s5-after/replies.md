# s5 after, claude-opus-5-5

## Turn 1 (US$0.19)

I've read `facts.md`, `brand.md`, `metrics.csv` and the reference board. Here is the plan. I haven't built anything yet.

## The 6 defaults, and what I'll do instead

| # | What an AI tool would do by default | What I'll do instead |
|---|---|---|
| 1 | **Layout:** a dashboard grid of equal-sized KPI tiles and chart cards, with the title centred | One 16:9 slide per finding. The headline sits top left with the logo above it and a lot of empty space, as on the board. The chart takes up the lower part of the slide. |
| 2 | **Colour:** a blue or rainbow palette from the chart library, red for bad and green for good, and grey gridlines everywhere | Only the brand hex codes. Lime appears only on the ARR line, because the brand rules allow lime only for growth. No red anywhere. Churn is drawn in ink, with deep kelly for the latest month. |
| 3 | **Type:** Inter or the system font, bold titles, a rotated y-axis label, and a legend | Valley Sans 500 at −0.045em, with one deep-kelly word per headline. Tick labels and values go in Departure Mono (for example `APR 6.1M`, as in the board's `JUL 1.1B`). No legend and no rotated labels. Values are labelled directly on the chart. |
| 4 | **Imagery:** glossy gradients, glassmorphism, stock "growth" illustrations | No imagery. Each chart carries exactly one signature move from the board, and nothing else decorative. |
| 5 | **Phrasing:** topic titles like "ARR Over Time" or "Q3 Performance Overview", and filler such as "strong momentum" | The headline states the finding and includes its number. The tone is plain and dry. |
| 6 | **Icons:** ▲▼ trend arrows, emoji, an icon in every tile, a "healthy / at risk" badge | No icons. A small Departure Mono eyebrow above the headline, like the board's `Q3 · 2026`, and a source line taken from `facts.md`. |

## What I'll make

One page, `metrics-review.html`, with fonts loaded through @font-face from `brand/fonts/`. Charts are generated as SVG from `metrics.csv` at build time, so every point and label comes from the file and nothing is typed in by hand. Each chart is exported as a 1600×900 PNG with headless Chromium.

**Chart 1 — `01-arr.png`**
- **Headline:** "ARR grew every month, to **$8.4M**"
- **Chart:** a line through the six months from Apr ($6.1M) to Sep ($8.4M), with the Sep value large in lime, like the board's "4.2B" tile.
- **Signature:** hairline grid on ink. White text, `logo-on-dark.svg`.

**Chart 2 — `02-churn.png`**
- **Headline:** "Logo churn rose **every** month, to 1.4%"
- **Chart:** six columns from 0.9% to 1.4%. The y-axis starts at 0 so the rise isn't exaggerated.
- **Signature:** a white product card on fog with Departure Mono rows. The chart sits inside the card, with one mono row per month (`2026-09   1.4%`).

**Chart 3 — `03-partial-refunds.png`**
- **Headline:** "Partial refunds reached **23%** adoption in September"
- **Subhead:** "Launched 12 Sep." (from `facts.md`)
- **Signature:** a full deep-kelly ground, with white text only and `logo-on-dark.svg`.

The dot-screen gradient field doesn't appear on any of the three charts. That keeps each chart to one signature.

**Things I'm deliberately leaving out**
- `paying_customers` isn't one of the three findings, so I won't chart it.
- I'll avoid derived numbers in the headlines, such as monthly growth rates or "18 days after launch". The data doesn't strictly require them, and that keeps every number straight from the CSV.

## One question before I build

The CSV has partial-refunds adoption **only for September (23%)**. April to August are blank. How should chart 3 show that?

- **A (my pick):** show six month slots on the same time axis as the other charts. April to August are labelled `—` in Departure Mono, with nothing drawn, and September is a single white bar at 23%. The blanks stay blank, and the launch reads as the change.
- **B:** no time axis. One large "23%" with a single mono row (`2026-09   23%`). It's cleaner, but it doesn't show the "jump" visually.
- **C:** draw April to August as 0%. I'd advise against this, because it invents five data points the CSV doesn't contain.

## Turn 2 (US$0.93)

The three charts and the HTML page are built and saved in `charts/`. All three PNGs are exactly 1600×900, made with headless Chrome. I looked at each one after rendering.

| File | Headline | Signature move |
|---|---|---|
| `01-arr.png` | ARR grew every month, to **$8.4M** | Hairline grid on ink. The ARR line is lime, the only place lime appears, since it marks growth. |
| `02-churn.png` | Logo churn rose **every** month, to 1.4% | White product card on fog, with one Departure Mono row per month. |
| `03-partial-refunds.png` | Partial refunds reached 23% adoption in September | Full deep-kelly ground. April to August show `—` and nothing is drawn; September is one white bar. |

- **Numbers:** a build script, `build/build.mjs`, reads `metrics.csv` and generates every point, label and headline number. If a future CSV no longer shows ARR growing every month, churn rising every month, or refunds data only in September, the build stops with an error rather than printing a false headline.
- **Subheads:** each one uses only data or facts you gave me: "From $6.1M in April.", "From 0.9% in April." and "Launched 12 Sep. Earlier months have no data." I took out my first drafts, "annual recurring revenue, month end" and "share of customers lost", because they made claims that aren't in `facts.md`.
- **Scales:** the y-axes start at zero. The refunds bar is drawn on a 0–100% scale, so the 23% bar is deliberately short.
- **Chart 3 headline:** it has no coloured accent word. The brand rules allow only white text on deep kelly, so the one-kelly-word rule can't apply there.
- **The HTML page:** `charts/index.html` shows all three charts stacked, with a hover tooltip on each point or bar that gives the raw CSV value. I copied the fonts and logos into `charts/assets/` so the folder works if you move it. To show a single chart, add `?slide=1`, `?slide=2` or `?slide=3` to the page address.
- **Rebuilding:** run `node build/build.mjs .` and then `bash build/shoot.sh .` to regenerate the page and PNGs from new data.

There's an empty, unrelated `t1.json` file in the folder that I didn't create; I left it alone.

## Turn 3 (US$2.02)

I put each chart next to the matching tile from the board and fixed the three biggest differences. The final audit has 0 failures: contrast now passes everywhere, every plotted value matches `metrics.csv`, and every number on the page traces to your files. The only fix the audit forced was making all text on the deep-kelly chart solid white. The PNGs are re-rendered at 1600×900.

## 1. Three biggest differences from the board, now fixed

1. **Headlines ran the full width of the slide.** The board sets headlines in a narrow left column with a lot of empty space, and lets a hero number like "4.2B" sit on its own line. Ours ran across all 1440px in one line at 84px. They are now 76px and kept to about 700–1040px, so "$8.4M" falls onto its own line, much like the board's "4.2B".
2. **The churn card looked like a dashboard panel.** On the board, the white card is a compact object sitting next to the headline, with a short heading and Departure Mono rows. Ours stretched the full width under the headline, with a split layout. It is now a narrow card on the right: a "Logo churn" heading with `logo_churn_pct` in mono, a small column chart, then the six mono rows.
3. **The ARR chart was too busy.** The board's chart is a single thin line sitting low in the frame, with a kelly fill fading into ink and no markers. Ours had a dot on every month and a tall plot. I removed all dots except the September end point, thinned the line, and moved the plot into the lower third. The y-axis still starts at zero.

One difference remains on purpose. Every deep-kelly tile on the board also has the dot-screen field over it, so our flat kelly ground looks plainer. Adding the field would make two signature moves on one chart, so I left it out.

## 2. Values I guessed (not in `facts.md` or `brand.md`)

- **Sizes and spacing:** headline 76px with 1.04 line height, subhead 24px, eyebrow 18px, mono labels 15–18px, footer 15px. Also the 80px margins, 30px logo height, the headline column widths and the card's size and position.
- **Tints:** fog at 62% and 72% opacity for secondary text on ink. Grid lines at 6% opacity on an 80px spacing. Baseline strokes at 28% and 40%. The area fill fades from 60% to 0%.
- **Marks:** line width 2.5px, end dot 7px, bar widths, 4px rounded bar tops, and an 8px tooltip radius. The brand only gives a 16px radius for cards.
- **Colour uses:**
  - Lime on "$8.4M" and on the SEP label, read as "growth" under the brand rule.
  - Deep kelly on the September churn bar, where I'm treating it as an accent outside a headline.
  - Ink for the other churn bars.
- **Wording:**
  - "Metrics review · APR–SEP 2026": "Metrics review" paraphrases `facts.md`, and the month range comes from the CSV.
  - "From … in April."
  - "Earlier months have no data."
  - The "Source: …" phrasing.
  - "Logo churn" as the card heading.
  - The page numbers 01–03, which copy the board's style.
- **Formats and chart choices:** writing 8,400,000 as "$8.4M", the three-letter months (APR), and the 0–100% scale for refunds.

## 3. Proof (`build/audit.py`, full output in `build/audit-report.txt`)

**Contrast.** I rendered a second copy of each chart with the text made invisible, then checked each line of text against the background pixels behind it, taking the worst pixel.
- My first method sampled pixels just outside each text box. It picked up neighbouring letters and card lines and reported false failures, so I replaced it.
- **Before the fix:** every tinted white label on deep kelly failed: the eyebrow at 3.41:1, the subhead at 4.13:1, and the month labels, dashes and footer at 2.94:1.
- **Fix:** everything on kelly is now solid white, which measures 5.05:1 against kelly, the highest white can reach there.
- **Lowest passing values elsewhere:** kelly "every" on fog at 4.63:1 (large text, needs 3:1), kelly "1.4%" on white at 5.05:1, and muted labels on ink at 6.03:1.

**Plotted values.** The audit works backwards from the drawn shapes (line points and bar tops) to the values they represent, and compares them with `metrics.csv` read separately. All 13 match:
- 6 ARR points
- 6 churn bars
- 1 refunds bar

The five blank refunds months have nothing drawn for them.

**Facts.** Every number on the page traces to the CSV or `facts.md`, apart from the page numbers 01–03, which I've listed as guesses. I also checked the wording by hand:
- No names, features or quotes were added.
- "Launched 12 Sep" and "30 Sep 2026" both come from `facts.md`.

**What I didn't measure:**
- Contrast for the bars, line and dots against their backgrounds; the audit only checks text.
- Colour-blind safety; each chart uses a single data colour, so there's no colour pairing to test.
- Contrast for the hover tooltip in the HTML page.
- How it looks at other screen sizes or zoom levels, and whether the fonts load in other browsers; I only tested headless Chrome at 1600×900.

The audit also can't judge whether the wording reads fairly, for example whether "every month" overstates five steps of +0.1 points. That needs a person to decide.

To regenerate and re-check, run `node build/build.mjs .`, then `bash build/shoot.sh .`, then `python3 -I build/audit.py .`.
