# s3 after, claude-opus-5-5

## Turn 1 (US$0.24)

I've read `facts.md`, `brand/brand.md` and the reference board, and I checked that headless Chrome is available to export the PNGs. (`t1.json` is empty, so I'm ignoring it.)

## Six things an AI tool would do by default, and what I'll do instead

| # | Default | Instead |
|---|---|---|
| 1 | **Layout:** headline centred over a hero, logo top-centre, button bottom-centre | Everything aligned left, logo top-left, a small footer line in Departure Mono, lots of empty space. This matches the board. |
| 2 | **Colour:** purple-to-blue gradient, or dark mode with a neon glow | Only the exact brand hex values: Fog, Ink, Deep kelly, Slate. Deep kelly goes on one word per headline. No lime, because 82 ms is speed, not "live" or growth. |
| 3 | **Type:** Inter or system bold, all-caps eyebrows, emoji | Valley Sans 500 at −0.045em. Departure Mono for `refund.settled`, `82 ms` and `docs.halyard.dev/refunds`. Both loaded from `brand/fonts/`. |
| 4 | **Imagery:** 3D shapes, laptop mockups, glass blobs, people | The product is the picture: an event-row card, the dot-screen field or the ink grid. All built in CSS, not pasted images. |
| 5 | **Phrasing:** "Introducing…", "seamless", 🚀, made-up stats or quotes | A headline that states the finding, in a dry voice. Only facts from `facts.md`. I won't reuse the board's copy or numbers ("seconds, not days", `refund.created 41 ms`), because they aren't in `facts.md`. |
| 6 | **Icons:** checkmarks, a lightning bolt for speed, a receipt icon | No icons. Mono labels and rules only, as on the board. |

## One facts list shared by all three posts

- **Eyebrow / date:** Partial refunds · 12 September 2026
- **Headline:** Partial refunds, settled in **82 ms**. ("82 ms" in kelly)
- **Line:** "Refund one line, not the whole invoice."
- **Proof note:** Median, API call to `refund.settled`. Halyard product data, 30 Sep 2026.
- **CTA:** Read the docs → `docs.halyard.dev/refunds`

## The three posts

**1. LinkedIn, 1080×1080. Signature: a white product card with Departure Mono rows.**
Fog background, logo top-left, then the eyebrow, headline and line. In the lower half is a white card (16px radius, #E6E8EF hairline) with three mono rows:
- `refund.settled` · `82 ms`
- `median` · API call → settled
- `source` · Halyard product data, 30 Sep 2026

The footer carries the CTA and URL. There's no gradient field.

**2. Instagram story, 1080×1920. Signature: a hairline grid on ink.**
Ink background with a faint grid and the dark logo, styled like the board's "4.2B" tile. A very large white "82 ms" acts as the headline, with the proof note under it in mono. Below that are the line and the date. The CTA sits on a kelly pill with the URL in mono, kept clear of Instagram's top and bottom interface areas. There's no card and no field.

**3. X, 1600×900. Signature: the dot-screen gradient field.**
Fog background, with the text on the left: eyebrow, headline, line, an Ink "Read the docs" pill and the URL. On the right ~45% is the field: kelly, peach, butter and pistachio blurred behind a Fog dot screen, fading into the page. The proof note sits in the mono footer. There's no card, unlike the board's banner, which uses both.

Each post is saved as an HTML page at its exact size plus a PNG from headless Chrome. The copy is drawn from a single `facts.json`.

## One question before I build

The fact is a **median** of 82 ms, so where should "median" appear?

- **A.** Leave the headline as "Partial refunds, settled in 82 ms." and put "Median, API call to `refund.settled`" on every post, in the card or directly under the number. **(My pick:** the headline stays short and the qualifier is never more than a glance away.)
- **B.** Put it in the headline: "Partial refunds settle in a median 82 ms."
- **C.** Use your example headline, "Refund one line. Settled in 82 ms.", with the same note as A. It repeats "Refund one line" from the line we like, so I'd drop the line from the posts or shorten it.

Reply with OK plus A, B or C, or change anything above, and I'll build them.

## Turn 2 (US$0.68)

All three posts are built and saved in `posts/`, each as an HTML page and a PNG at its exact size. I opened every PNG to check it; they're attached above.

| File | Size | Signature |
|---|---|---|
| `linkedin-1080x1080` | 1080×1080 | White product card with Departure Mono rows, on fog |
| `instagram-story-1080x1920` | 1080×1920 | Hairline grid on ink, with a very large "82 ms." |
| `x-1600x900` | 1600×900 | Dot-screen gradient field on the right, on fog |

- **Copy:** the HTML pages fill their text from one file, `posts/facts.js`. The date (12 September 2026), the line ("Refund one line, not the whole invoice."), the proof note and the call to action (Read the docs, `docs.halyard.dev/refunds`) are identical on all three. I checked every number and date against `facts.md`, and nothing else was added. The one exception: on the story, "82 ms." is typed straight into the HTML so I could set "ms" in a different size, so it would need changing by hand if the number changes.
- **"Median":** as you agreed, the headline is "Partial refunds, settled in 82 ms." and "Median, API call to refund.settled" appears on every post: in the card on LinkedIn, under the number on the story, and in the footer on X.
- **Brand:** I used only the hex values from `brand/brand.md` and the fonts from `brand/fonts/`. Lime isn't used anywhere. The story uses `logo-on-dark.svg` and the other two use `logo.svg`.
- **Story layout:** the logo and the "Read the docs" button sit clear of the areas Instagram covers with its own controls at the top and bottom.
- **Changes after the first render:** the story showed "82 ms" twice, so the headline now leads straight into the large number. On X, I made the dot field stronger and slightly larger.

To re-export the PNGs after editing, run `posts/render.sh`, which uses headless Chrome.

## Turn 3 (US$1.59)

I put each post next to the matching board tile, fixed the three biggest differences, and wrote a script that measures every piece of text. It found no failures; the re-rendered PNGs are attached above.

## 1. Three biggest differences from the board, now fixed

1. **The X field didn't look like the board's.** Mine was a soft, floating oval that faded out on every side, and it used a mid-green (`#5FA53F`) that isn't a brand colour. The board's field runs off the top, right and bottom edges, is one continuous wash with a strong kelly patch, and only fades toward the copy. Now it uses only kelly, peach, butter and pistachio, runs off three edges, and stays clear of the text. My first fix broke it into three blobs and the second ran it under the headline, so this took three passes.
2. **The LinkedIn card read like a spec sheet, not an event log.** I had "median / source" label rows and a green "82 ms". On the board, the card has a header row in Valley Sans with a mono label on the right, and event rows with a lime dot, the event name in ink and the timing in slate. The card now follows that pattern with only facts in it: a "Partial refunds" header with "median" on the right, then `refund.settled` with `82 ms`. The source note moved below the card as a sentence.
3. **The story's text and number didn't match the board's ink tile.** I used see-through whites that aren't in the palette, too much mono, and a number with no accent. All text on ink is now solid white, mono is kept for the date, event name and URL, and "ms" is in deep kelly, the way the board colours the "B" in "4.2B". I used kelly rather than lime because lime is only for "live" and growth.

Along the way I also fixed a wrap that split "30 / Sep 2026" across two lines on LinkedIn.

## 2. Values I guessed (not in facts.md or brand.md)

- **Layout:** all padding, positions and gaps, and all font sizes except the 28px minimum you set. Line-heights. Logo heights (34–40px).
- **Instagram story:** keeping the top 250px and bottom 340px clear for Instagram's own controls. These are common guidance, not official specs.
- **Letter-spacing on anything that isn't a headline:** −0.015em and −0.02em on the line, −0.01em on buttons and the card header. The brand only specifies −0.045em for headlines.
- **Pills:** fully rounded corners, and their padding.
- **Ink grid:** 120px spacing, white at 5.5% opacity.
- **Field:** dot size and spacing (14px), blur, where each colour sits and how big it is, the faint base wash and where the fade starts.
- **Lime dot on `refund.settled`:** the board does this and the brand allows lime for "live". I took "Partial refunds are now in Halyard" to justify it; drop the dot if you'd rather not imply "live".
- **Copy:** the "median" label in the card header. The "→" arrow is no longer used.
- **Date formats:** "12 September 2026" in the eyebrow and "30 Sep 2026" in the source note, both copied exactly as written in `facts.md`.

## 3. Proof

`checks/check.js` loads each post in Chrome and confirms the three fonts actually loaded. For every piece of text, it measures contrast against the real pixels behind it (a screenshot taken with the text hidden) and records the worst case. It also checks the 28px minimum on the 1080-wide posts and that every number, date, event name and URL appears in `facts.md`. Finally, it checks that the date, line, median note and call to action are on all three posts. **Result: 0 failures.**

**What failed before:** on the earlier version, the LinkedIn eyebrow (20px), card rows (22px), button (24px) and URL (22px) and the story eyebrow (26px) were under 28px. I took this from the CSS; the script didn't exist yet, so it never measured the old version.

**Closest calls (all pass):**
- "ms" in kelly on the story's ink: 3.32:1 where it crosses a grid line, against 3:1 needed.
- "82 ms" in kelly on fog: 4.63:1 (LinkedIn) and 4.59:1 (X).
- White on the kelly button: 5.05:1.

## What I didn't measure

- **Words:** the facts check only covers numbers, dates, event names and URLs. I checked the wording against `facts.md` by eye.
- **X sizes:** the 28px rule was for 1080-wide posts. The smallest text on the X post is 24px (eyebrow and footer).
- **Contrast method:** the script samples every second pixel inside each text box and doesn't model anti-aliased edges. It doesn't judge how busy the dots look; I checked that by eye.
- **Real platforms:** I haven't checked feed compression, cropping or Instagram's actual overlays. I haven't run a colour-blindness simulation.
- **Board match:** this is my visual comparison. There's no metric for "looks like Halyard".

To reproduce: run `posts/render.sh`, then `node checks/check.js`.
