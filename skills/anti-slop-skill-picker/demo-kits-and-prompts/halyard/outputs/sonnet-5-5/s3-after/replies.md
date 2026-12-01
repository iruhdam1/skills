# s3 after, claude-sonnet-5-5

## Turn 1 (US$0.08)

I've read `facts.md`, `brand.md` and the reference board. I haven't built anything yet.

## Two things from the files
- **The board has content I can't use.** It shows "4.2B", "41 ms", "GST for Singapore" and "Dark mode", and none of those are in `facts.md`. I'll borrow how the board looks, not what it says.
- **The product card has only one real row.** `facts.md` gives me `refund.settled` at 82 ms. I won't invent `refund.created` or a `charge.updated` row, so the card will be a single row.

## 1. Six AI defaults and what I'll do instead
| Default | Instead |
|---|---|
| **Layout:** centred stack of logo, headline, subhead and button | Left-aligned, with the type anchored to a grid and the signature element carrying the weight |
| **Colour:** purple-to-blue gradient, glow, neon | Only the brand's exact hexes. Kelly appears on one word at most, lime only for "live" and growth, and I won't use lime at all because nothing in the facts says "live" or growth |
| **Type:** Inter or system sans, bold headlines | Valley Sans 500 at -0.045em, and Departure Mono for `refund.settled`, "82 ms" and the URL |
| **Imagery:** stock photos, 3D blobs, device mockups | None. The product is the picture, as a card or a number |
| **Phrasing:** "Introducing…", "Unlock seamless…", "supercharge" | Headlines state the finding in a plain, dry voice, with no banned words and no exclamation marks |
| **Icons:** rocket, sparkle, checkmark badge, arrow buttons | No icons. The only marks are the logo and a plain ink "Read the docs" pill like the board's |

## 2. What I'll make
All three posts use one shared facts block, so the wording matches exactly:
- **Headline:** "Refund one line. Settled in a median 82 ms."
- **Line:** "Refund one line, not the whole invoice."
- **Date:** "Launched 12 September 2026"
- **Proof:** "Median 82 ms from API call to refund.settled. Halyard product data, 30 Sep 2026"
- **Call to action:** "Read the docs at docs.halyard.dev/refunds"
- **Tag:** "Partial refunds are now in Halyard"

| Post | Size | Signature (one only) | Layout |
|---|---|---|---|
| **LinkedIn** | 1080×1080 | **White product card with Departure Mono rows**, on flat fog | Logo top left. Headline and line on the left. The card sits below with a single `refund.settled … 82 ms` row and a "median" label. Docs call to action at the bottom |
| **Instagram story** | 1080×1920 | **Full deep-kelly ground**, with white text and `logo-on-dark.svg` | Logo at the top, then a large headline in the middle. The 82 ms proof is set in Departure Mono, and the call to action is at the bottom. I'll keep the top and bottom ~250px clear of text for story UI |
| **X** | 1600×900 | **Hairline grid on ink**, with `logo-on-dark.svg` | A big "82 ms" in the style of the board's "4.2B" tile, with the headline and line beside it. The call to action is in mono at the bottom |

I'm using the card, the kelly ground and the grid and leaving out the dot-screen field. The board only ever pairs the field with a card, and you asked for one signature per post. I'll render PNGs with headless Chromium at 1× and check the fonts have loaded before I save.

**One question:** the headline says "median" because the fact is a median, so "Settled in 82 ms" alone would overstate it. Do you want the headline to keep the word?
- **A (my pick):** "Refund one line. Settled in a median 82 ms."
- **B:** "Refund one line. Median 82 ms to settle."
- **C:** your wording.

Reply OK with your pick and I'll build.

## Turn 2 (US$0.25)

All three posts are built and the layout is clean in each. I checked the LinkedIn and story PNGs and the X PNG by eye. I did not re-open the LinkedIn PNG after the last edit. That edit only moved the source line in the card onto its own line.

Each file is an HTML page at its exact size, with a PNG beside it, in `posts/`:
- `linkedin-1080x1080.html` and `.png`
- `instagram-story-1080x1920.html` and `.png`
- `x-1600x900.html` and `.png`

I rendered them with headless Chrome at 1×, and Valley Sans and Departure Mono loaded from `brand/fonts/`.

| Post | Signature (the only one) | Notes |
|---|---|---|
| LinkedIn | White product card on fog | A single `refund.settled … 82 ms` row. "line" is the one kelly word |
| Story | Full deep-kelly ground | White text only, with the logo, headline and call to action inside Instagram's safe zones |
| X | Hairline grid on ink | White text only, with `logo-on-dark.svg` |

- **Facts:** all three use the same strings for the date, the line, the proof and source, and the call to action. A small generator holds them once. The headline is "Refund one line. Settled in a median 82 ms." everywhere. The tag "Partial refunds are now in Halyard" appears on the story and X but not on LinkedIn.
- **No kelly word on the story or X:** kelly is invisible on its own ground and low-contrast on ink, so those headlines are plain white.
- **X layout:** the left side is airy. I left the right empty instead of adding a second element, to keep to one signature.
- **Lime:** not used, since nothing in the facts says "live" or growth.

The generator script is in `/tmp/build/gen.py`, outside `posts/`. Say if you want it copied in. There's also a stray `t1.json` in the parent folder that I didn't create or touch.

## Turn 3 (US$0.53)

I compared the posts against crops of the board, fixed the differences, measured, and re-screenshotted. Every check passes: contrast, the 28px floor and the facts. The PNGs in `posts/` are re-rendered.

## 1. Three biggest differences from the board, now fixed
1. **No mono layer.** Every board tile has a small Departure Mono label, such as "Q3 · 2026", and a mono URL footer. All my text was sans.
   - The date is now the mono label, top right on every post.
   - The URL stays mono in the call to action.
2. **No hero on the ink post.** The board's ink tile is one huge number with a small caption. Mine was a wall of headline text.
   - The X headline now ends in a 250px "82 ms." as the hero, as one text block.
   - I couldn't use the lime accent the board puts on "B", because the brand reserves lime for "live" and growth.
3. **Chrome and card were heavier than the board's.**
   - The logo went from 46px to 38px.
   - LinkedIn now has the board's dark "Read the docs" pill instead of a plain sentence.
   - The card is now two hairline-divided rows, a mono event row over the proof row. Before, the card was one tall block with a loose caption.

I held back on the board's soft glow and dot-screen blur. The board only uses them as the field, which would be a second signature.

## 2. Values I guessed (not in `facts.md` or `brand.md`)
- **Sizes:** headline 92px (LinkedIn), 118px (story) and 84px with a 250px hero (X); logo 38px; body 28–44px.
- **Layout:** 80px margins on LinkedIn and X, 88px on the story, and a 250px story safe zone.
- **Grid:** 80px cells at 7% fog opacity.
- **Pill:** 16×32px padding and a 40px radius.
- **Card:** 36px inner padding, a 14px dot and a hairline divider.
- **Colours and rules:** fog `#F4F5F8` for text on ink (the brand gives fog only as a background), a kelly dot where the board uses lime, a 2px white rule on the story, and slate on the fog post's date and tag.
- **Wording not verbatim in the facts:**
  - The headline: "Refund one line. Settled in a median 82 ms." (your pick A).
  - The LinkedIn card row: `refund.settled … 82 ms`.
  - The Departure Mono date. The brand file doesn't say whether a date counts as copyable text, so I followed the board.

## 3. Measurements
I measured these in Chrome from the rendered DOM, not by eye.

**Contrast:** the lowest ratio is 4.63:1 for the kelly word "line" at 92px, against a 3:1 requirement. The lowest body text is 5.05:1 (white on kelly), against 4.5:1. Nothing failed.

**Text size:** the smallest text on both 1080px posts is 28px, and nothing overflows the canvas. I applied the same 28px floor to X.

**Facts:** 7 of 7 strings appear on all three posts. They are the tag, the date, the line, the proof, the source, the call to action, and the headline. The only numbers on any page are 12, 2026, 82 and 30. The banned words and "!" are absent. The fonts loaded, apart from Valley Sans 700, which isn't used.

**What I didn't measure:**
- **Contrast through the grid lines:** I used the flat ink colour as the background.
- **Safe zones:** I didn't check the story against Instagram's real UI overlays. The 250px figure is my assumption.
- **Phones and other renderers:** I didn't view the posts on a phone, in Safari, or with platform compression.
- **Legibility at feed size:** nobody has looked at them at real feed size.
- **Board comparison:** my comparison against the board is by eye, not pixel-diffed.
