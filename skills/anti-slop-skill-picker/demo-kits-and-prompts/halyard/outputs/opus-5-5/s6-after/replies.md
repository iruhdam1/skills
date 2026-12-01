# s6 after, claude-opus-5-5

## Turn 1 (US$0.18)

I've read `facts.md`, `brand/brand.md` and looked closely at the reference board. Here's the plan. Nothing is built yet.

## The one facts list (every piece uses these exact strings)

| Field | String |
|---|---|
| Title | Refunds without the spreadsheet |
| Date | Thursday 10 December 2026 |
| Time | 5pm to 5:45pm GMT |
| Where | Online (Zoom) |
| Speaker 1 | Priya Raman · Head of Developer Relations, Halyard |
| Speaker 2 | Dana Okoye · staff engineer, Northwind Labs |
| Link | halyard.dev/webinar |
| Label | Webinar |

The board has details that aren't in `facts.md`: `refund.settled`, the ms timings, `priya@halyard.dev`, "Halyard Settle 2026" and 4.2B. I'll borrow the board's *look* but none of those details.

## Six defaults, and what I'll do instead

1. **Layout:** a centred stack with a "FREE WEBINAR" pill, a big headline, a row of headshots and a button at the bottom. **Instead:** left-aligned like the board, with the logo top-left, the headline in the upper third and a small Departure Mono footer row (`halyard.dev/webinar`).
2. **Colour:** a purple-to-blue gradient, neon glow or glassmorphism. **Instead:** only the exact hex values from the brand file. Fog, ink and deep kelly do the work. One kelly word per headline. No lime, because nothing here is "live" or growth.
3. **Type:** Inter or Poppins Bold, all caps, a heavy headline. **Instead:** Valley Sans 500 at −0.045em, in sentence case. Departure Mono for the date, time and URL.
4. **Imagery:** circular speaker headshots, a stock laptop photo or 3D blobs. **Instead:** no images. Speaker names are set as type, styled like the board's speaker cards: name large, role in slate, company in kelly.
5. **Phrasing:** "Join our exclusive webinar!", "Don't miss out", "Save your seat", "Unlock…". **Instead:** the headline is the finding, "Refunds without the spreadsheet". The call to action is a plain "Sign up" plus the URL in mono. No urgency claims and no "free".
6. **Icons:** calendar, clock and video-camera icons next to the details. **Instead:** short Departure Mono labels (`Date`, `Time`, `Where`), like the `API / Tax / Dash` card on the board.

## The pieces

**1. LinkedIn post, 1080×1080. Signature: a white product card with Departure Mono rows**
- Fog background, logo top-left, small mono label "Webinar".
- Headline "Refunds **without** the spreadsheet", with one word in kelly.
- Below it, a white card (16px radius, #E6E8EF hairline) with four rows: Date, Time, Where, Speakers. The two speakers each get a row: name in ink, role and company in slate.
- Footer: `halyard.dev/webinar` in mono.
- No dot field and no grid.

**2. Email header, 1200×400. Signature: the dot-screen gradient field**
- Fog background. The right ~45% is the blurred kelly, peach, butter and pistachio field seen through a fog dot screen, like the wide banner on the board.
- Left side: logo, "Webinar" label, the headline over two lines, then one mono line: `Thursday 10 December 2026 · 5pm to 5:45pm GMT`, then `halyard.dev/webinar`.
- Speakers are left out because they don't fit legibly at 400px tall. They can go in the email body.
- No card.

**3. Instagram story, 1080×1920. Signature: a full deep-kelly background**
- Flat #2E7F0D, all text white, `logo-on-dark.svg`. No field texture, so it stays a single signature.
- Top: logo and "Webinar".
- Upper third: the headline, large.
- Middle: the two speakers set as large type, name over role and company.
- Lower third: date, time and "Online (Zoom)" in mono.
- Bottom: "Sign up" and `halyard.dev/webinar`, kept above Instagram's bottom safe zone (roughly the bottom 250px).

**Build:** three HTML files at exact pixel size with the fonts loaded via `@font-face` from `brand/fonts/`. Then I'll render a PNG of each with headless Chromium and check each PNG against the board side by side.

## One question before I start

**Which word in the headline should be kelly?** (On the green story everything is white, so this applies to the LinkedIn post and the email header.)
- a) **"without"**: puts the stress on what goes away. This is my pick.
- b) **"spreadsheet"**: puts the stress on the pain point.
- c) **"Refunds"**: puts the stress on the topic.

Reply with a letter, or just "OK" to go with (a) and the plan above.

## Turn 2 (US$0.84)

I've built all three pieces and saved them in `promos/`. Each has its HTML file and a PNG at the exact size (1080×1080, 1200×400, 1080×1920), rendered with headless Chrome.

| Piece | Signature move | What it shows |
|---|---|---|
| `linkedin-1080x1080` | White card with Departure Mono row labels | Logo, "Webinar", headline with "without" in kelly, then a card with the date, time, where and both speakers, then a "Sign up" pill and `halyard.dev/webinar` |
| `email-header-1200x400` | Dot-screen gradient field on the right, fading into fog | Logo, "Webinar", headline with "without" in kelly, one mono line with the date and time, and the link in kelly. Speakers are left out, as planned. |
| `instagram-story-1080x1920` | Full deep-kelly background, everything in white | Logo, headline, both speakers set as large type, the date, time and "Online (Zoom)" in mono, then "Sign up" and the link. Everything sits between 250px and 1670px from the top, clear of Instagram's top and bottom bars. |

**How the facts stay consistent:** all three pages pull their text from one file, `promos/facts.js`, which holds the strings from `facts.md`. The title, date, time and link are therefore identical everywhere. If a detail changes, edit that file and run `./shoot.sh` to re-render all three PNGs.

**What I checked:**
- Every colour in the source is one of the hex values in `brand.md`. The peach, butter and pistachio appear only inside the field, and there's no lime.
- The fonts load from `brand/fonts/` via `@font-face`, and the logos come from `brand/`.
- I compared each PNG with the board. In the first render of the story, "without" was kelly on kelly and disappeared; that's fixed.
- None of the board's example details (`refund.settled`, the ms timings, `priya@halyard.dev`, 4.2B) appear in the pieces.

**Two things to know:**
- Dana Okoye's role is set as "staff engineer" in lowercase, exactly as `facts.md` has it. The board's speaker card capitalises it as "Staff engineer", so tell me if you want that instead.
- On the story, the "Sign up" button is a white pill with kelly text. That follows the "never dark text on green" rule, because the text sits on white rather than on green.

## Turn 3 (US$1.77)

I fixed the three biggest differences from the board and re-screenshotted all three pieces. All three now pass the contrast and minimum-size checks, and every fact matches `facts.md`.

## 1. Three biggest differences from the board, now fixed

I put each PNG next to `reference-board.png` at the same height and compared them.

1. **Our layouts were packed edge to edge.** Board pieces have a mid-sized headline under a small mono eyebrow, then lots of empty background, and content near the bottom. Ours had a 96–136px headline jammed against a full-width card.
   - LinkedIn: headline is now 88px under a mono "Webinar" eyebrow, the card sits at the bottom, and there's open fog in between.
   - Story: headline is now 120px with the URL right under it, the same structure as the board's "Ship the refund today" slide.
2. **Our card didn't match the board's card.** The board's card uses rows of mono label, a title in ink, then a smaller subtitle in slate (like the `API / Tax / Dash` card). Ours had four rows with a two-speaker stack.
   - It's now three rows in the board's pattern: When (date, then time · Online (Zoom)), and one Speaker row per speaker.
3. **The email field was too coarse and too saturated.** It had 14px dot spacing with big, solid dots. The board has finer dots with plenty of fog showing between them.
   - Spacing is now 10px with smaller dots, and the field fades out before it reaches the text.

**One difference I didn't fix, because your rule 5 blocks it:** every kelly piece on the board carries the dot field. Our story is flat kelly because "full deep-kelly background" was its one signature, so it looks plainer than the board's green pieces. If you count kelly with the field on it as a single move, I can add it.

To meet the new minimum sizes, the email header now stacks the date and time on two lines, and I removed the "Sign up" pill from the story, which keeps the URL.

## 2. Everything I guessed (not in `facts.md` or `brand.md`)

- **Words:**
  - Labels "Webinar", "When" and "Speaker". The checker found "Webinar" and "Speaker" in `facts.md`, but only inside "Webinar promo" and "Speakers:", so they're still my labels.
  - The "Sign up" pill text (from "Sign-up:").
  - The "·" separator, and joining role and company with ", ".
  - Dropping the speakers from the email and the pill from the story.
  - "without" as the accent word (you approved it, but it's still my pick).
- **Sizes and spacing:** every font size, padding, gap and logo height; the line breaks in the headline; headline line-height (1.0–1.02); the card's label column width (168px); and letter-spacing on everything except headlines (`brand.md` only gives −0.045em for headlines).
- **Colour use beyond the rules:**
  - Kelly for card labels and the email URL. The brand file only says kelly is for one headline word and full backgrounds; the board does this, but the file doesn't say so.
  - Slate on white, inside the card. The brand file only mentions slate on fog.
  - The pill's shape and padding, copied from the board.
- **The field:** blob positions, sizes and weights, dot spacing, how dot size scales, the fade ranges and the blending maths. All of it comes from looking at the board.
- **The story's safe zone:** I assumed Instagram's interface covers 250px at the top and bottom.

## 3. Measurements

**How I measured:** I read every text run's font size, colour and position from the live page, then sampled the actual PNG pixels inside each box to find the real background.

My first version of the script was wrong: it sampled pixels just outside each box, which picked up neighbouring glyphs, so it reported 16 failures that weren't there. The second version also counts pixels that are neither text, background nor the anti-aliasing between them, which would catch field dots behind text. I tested it on a box placed over the field, and it found 2,076 such pixels, so the test can fail.

| Check | Result |
|---|---|
| Contrast | All pass. Lowest is kelly on fog at **4.63:1**, which passes 4.5 only narrowly. White on kelly is 5.05, slate on fog 7.30, ink on fog 17.4. |
| Minimum size | All pass. Smallest text is 28px on the 1080-wide pieces and 32px on the email header. |
| Field dots behind text | None, on all three pieces. |
| Fonts | Valley Sans 400 and 500 and Departure Mono all load. |
| Facts | The title, date, time and link appear exactly as in `facts.md` on all three pieces. Every other string either matches `facts.md` or is one of the labels listed above. |

**What I didn't measure:**
- **The email header at the size people see it.** Most email clients show it about 600px wide, which halves everything: 32px text appears around 16px. Of everything here, this is most likely to matter.
- The logo wordmark, which is an image rather than text.
- Contrast at the anti-aliased edges of letters, as opposed to the flat colours.
- Whether any character falls back to a different font: I checked each font loaded, not each character.
- LinkedIn and Instagram compression, and the exact position of Instagram's interface overlays.
- Colour-blind simulation.
- How close to the board it looks overall. That part is my judgement from the side-by-side, not a measurement.

Everything is in `promos/`. `./shoot.sh` re-renders the PNGs. The audit script is outside the project at `/tmp/cmp/audit.py`; I can move it into `promos/` if you want to re-run the checks.
