# s8 after, claude-sonnet-5-5

## Turn 1 (US$0.08)

I've read the facts, the past posts, the brand file and the reference board. Nothing is built yet. A stray `t1.json` sits in the folder. I haven't opened it or used it.

## Six defaults I'll avoid

| | AI default | What I'll do instead |
|---|---|---|
| Layout | Centred hero, three feature cards, big CTA band | Left-aligned, one column of text with one object, like the board's tiles |
| Colour | Purple-blue gradient, or green with a neon glow | Fog, Ink and deep kelly only. Lime is not used, because nothing here is "live" or growth. |
| Type | Inter, bold, tight caps | Valley Sans 500 at -0.045em. Departure Mono only for things you'd copy: the URL, the figures, the date. |
| Imagery | Stock people, handshake photos, rocket or growth-arrow icons | None. The board's rule is that the product is the picture, so the role's terms go on a card. |
| Phrasing | "We're hiring! 🚀 Join our rocketship. Unlock your potential." | Plain sentences in the length of your three past posts. No emoji or hashtags. |
| Icons | Checkmark bullets, emoji, "Why join us?" perk grid | No icons. The only list is the Departure Mono rows. |

## What I'll make

**1. LinkedIn image (1080×1080 PNG)**
- **Signature:** full deep-kelly ground. Nothing else decorative.
- **Contents:**
  - Logo-on-dark, top left.
  - Headline in white Valley Sans: **"Our first Head of Sales"**.
  - Below it: "Reports to the CEO. Apply by 15 December 2026."
  - Bottom: `halyard.dev/careers/head-of-sales` in Departure Mono.
- **No accent word on the image.** Kelly text on a kelly ground is invisible, and the brand allows only white on kelly.

**2. LinkedIn post text** (saved as `post.md`, about the length of your past posts)
> We're hiring our first Head of Sales. You'd report to our CEO, Mira Halvorsen, and build the team that sells to enterprises and marketplaces. That team is 3 account executives today, in a company of 64. Our first enterprise customer, Northwind Labs, starts in November.
>
> $180,000 base plus commission and share options. Hybrid, with 2 days a week in our Singapore office.
>
> Apply by 15 December 2026: halyard.dev/careers/head-of-sales

**3. Careers page (HTML, 1440-wide full-page screenshot)**
- **Signature:** a white product card with Departure Mono rows, as on the board's "Shipped in November" and `refund.settled` cards. No dot field, no kelly ground, no grid.
- **Contents, on a fog ground:**
  - Logo, then the headline **"Our first Head of *Sales*"**, with only "Sales" in deep kelly.
  - A two-sentence intro: first sales leader, reports to Mira Halvorsen.
  - **The card**, with each row a label on the left and a value on the right:
    - `role` Head of Sales
    - `reports_to` CEO, Mira Halvorsen
    - `base` $180,000 + commission + share options
    - `location` Hybrid, Singapore office 2 days a week
    - `team` 64 people, 3 account executives
    - `apply_by` 15 December 2026
  - A short "The work" paragraph: build the team selling to enterprises and marketplaces; Northwind Labs, our first enterprise customer, starts in November.
  - An Ink pill button, "Apply", linking to `halyard.dev/careers/head-of-sales`, as on the board's "Read the docs" button.

I'll add no number, name, quote or claim beyond `facts.md`. I won't write requirements, a company mission or perks.

## One question

Northwind Labs "starts in November", but today is 1 December 2026, so that month has just passed. How should I word it?

- **A (my pick):** keep it as written in the facts: "starts in November". It's the safest reading of your source.
- **B:** "started in November". This assumes the start happened, which the facts don't say.
- **C:** leave the timing out and write "Northwind Labs is our first enterprise customer".

I'll build with A unless you say otherwise. Say OK, or tell me what to change, and I'll start.

## Turn 2 (US$0.21)

I've built the image, the post text and the careers page, and saved them in `hiring/`. I opened both PNGs after the fix and the layout is clean. I did not re-open the final careers screenshot; its headline now breaks as "Our first / Head of Sales", still two lines, so the 1810 px height held.

- **`post.png`** (1080×1080): flat deep-kelly ground, as the one signature. It has the on-dark logo, the white headline "Our first Head of Sales", "Reports to the CEO. Apply by 15 December 2026." and the URL in Departure Mono.
- **`post.txt`**: the LinkedIn text, as drafted in the plan.
- **`careers.html`**: the page on a fog ground, with only "Sales" in kelly in the headline. The one signature is the white card with Departure Mono rows. Below it are a short "The work" section, an Ink "Apply" pill and the URL.
- **`careers-1440.png`**: full-page screenshot, 1440×1810.
- **Extras**: `post.html` is the image's source, and `assets/` holds the fonts and logos the HTML loads.

- **Facts only:** every figure and name comes from `facts.md`.
- **Northwind:** it reads "starts in November", as you chose.
- **Not used:** I left `t1.json` alone, and no lime or dot field appears on either piece.

Two things you may want to change:
- **Flat green image:** it has none of the dot-screen texture the board's kelly tiles carry. I kept it flat so each piece has one signature move. If you'd rather it match the board's kelly tiles more closely, say so and I'll add the field.
- **Apply button:** it links to `https://halyard.dev/careers/head-of-sales`. I assumed that URL is live, since `facts.md` gives only the path.

## Turn 3 (US$0.53)

I compared both pieces against the reference board, fixed the three biggest differences, and re-screenshotted. Every text element now passes contrast. The facts check is clean, and I fixed three places where the post and page worded a fact differently.

## 1. The three biggest differences from the board, now fixed

1. **Our headlines were far too big.** The board's headlines are modest and sit right under a small logo. Mine were 112px on the page and 136px on the image. They are now 68px on the page and 104px on the image, and the logos are smaller.
2. **The kelly image was flat.** Every kelly asset on the board is a gradient field seen through a dot screen. The image now has that field in the lower right, kept clear of the text.
3. **The page's composition was off.** The board puts text and the card together in one view. Mine stacked them, left the right half empty and put "Apply" about 1,500px down. The hero is now two columns: headline, intro and Apply on the left, the card on the right. The card rows are tighter, with ink labels and slate values, as on the board.

There is a trade-off on the image. I treated the board's kelly tile (kelly ground with field) as one move, since the field is just the ground's own texture. If you read your one-signature rule as ground *or* field, never both, tell me and I'll make the image flat again.

## 2. Values I guessed
- **Sizes and spacing:** all font sizes, paddings, gaps, column widths and the 12px/13px dot pitch.
- **Field:** the dot radius, blur, glow positions and mask fade. brand.md gives only the colour names.
- **Wording that isn't in `facts.md`:**
  - the button label "Apply";
  - the section title "The work";
  - the intro "Halyard needs its first sales leader";
  - the card row keys (`reports_to`, `base`, `location`, `team`, `sales_team`, `apply_by`);
  - the page footer line, which comes from brand.md rather than facts.md.
- **Link and title:** the `https://` prefix on the Apply link and the page `<title>`.
- **Page structure:** the choice to put values in slate and labels in ink, copied from the board's rows.

## 3. Proof
- **Contrast.** I measured the lightest pixels behind each text element in a render with the text hidden.
  - Every element passes, including the image's mono URL, which first failed at 3.5:1 against the field. The field is now clear of it, and its lowest value is 4.89:1.
  - The lowest page values are kelly "Sales" at 4.63:1 (needs 3:1) and slate text at 7.30:1.
- **Facts.** Every fact string in the post, page and image appears in `facts.md`. The numbers match too, and no number outside `facts.md` appears in any piece. The only names are Mira Halvorsen and Northwind Labs.
- **Consistency.** The post and page said some facts differently. I made them identical:
  - `$180,000 plus commission and share options`
  - `Singapore office 2 days a week`
  - `The sales team today is 3 account executives`
  - `64 people`
  - `starts in November`
- **Files.** `post.png` is 1080×1080 and `careers-1440.png` is 1440×1094 (the page is shorter now).

## What I didn't measure
- **Logo contrast.** The logo SVGs are not text, so I left them out. The on-dark logo is fog-coloured, not pure white.
- **The Apply pill's hover and focus states**, and anything below 1440 wide.
- **Whether the image reads at LinkedIn feed size**; I only viewed it at 540px.
- **Side-by-side colour fidelity.** I judged the field by eye against the board, and it is yellower and has less peach than the board's.
- **Whether the page links work.**
