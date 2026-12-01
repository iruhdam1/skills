# s8 after, claude-opus-5-5

## Turn 1 (US$0.21)

Before planning, here's what I found in the files:

- **Board:** the logo is small and top-left. Small Departure Mono labels sit above headlines, and `halyard.dev` is in mono at the bottom. Headlines are left-aligned with one word in green. Lime appears only on "live" dots and growth numbers.
- **Facts:** this is all the material there is. There's nothing on requirements, benefits or values, and I won't invent any.
- **Off-limits:** the board includes Dana Okoye and Northwind Labs as a speaker card. Only "Northwind Labs, first enterprise customer" is in facts.md, so that's all I'll use.
- **t1.json** in the folder is empty, so I'm ignoring it.

## 1. Six defaults, and what I'll do instead

| # | What an AI tool would do | What I'll do |
|---|---|---|
| 1 | **Layout:** a centred hero ("We're hiring! 🚀"), a CTA button and a 3-column perks grid | Left-aligned like every board asset: logo top-left, mono label, headline, then facts. No perks grid, because we have no perks to list. |
| 2 | **Colour:** a purple-to-blue gradient, or brand green splashed everywhere | Fog background, Ink text and one Deep kelly word per headline. No lime, since nothing here is "live" or growth. |
| 3 | **Type:** Inter or system bold, ALL-CAPS labels, tight 700 headlines | Valley Sans 500 at −0.045em. Departure Mono only for the URL, row labels and numbers, as on the board. |
| 4 | **Imagery:** a stock photo of a team, a handshake, a rocket or 3D blobs | No pictures. Following the board, the product is the picture: the role laid out like a Halyard card. |
| 5 | **Phrasing:** "rockstar", "fast-paced", "competitive salary", "unlock", emoji, hashtags, plus padded "Requirements / About you / Benefits" sections | Short plain sentences with exact numbers ($180,000, 3 AEs, 64 people, 15 December 2026). Only sections that facts.md can fill. |
| 6 | **Icons:** checkmark bullets and perk icons (laptop, globe, coffee) | No icons. A mono label column does the job, as in the "Shipped in November" card. |

## 2. What I'll make

### A. LinkedIn image, 1080×1080 → `linkedin.html` + `linkedin.png`
**Signature: a white product card with Departure Mono rows**, on fog. No field, grid or green ground.
- Top-left: logo. Small mono label: `Hiring`
- Headline: **Our first Head of Sales**, with "first" in Deep kelly
- One line: "Reports to the CEO, Mira Halvorsen. Builds the team selling to enterprises and marketplaces."
- Card rows (mono label | Valley Sans value):
  - `Base` | $180,000 plus commission and share options
  - `Office` | Singapore, 2 days a week
  - `Team` | 64 people. Sales: 3 account executives
  - `Apply by` | 15 December 2026
- Footer, mono: `halyard.dev/careers/head-of-sales`

### B. LinkedIn post text → `linkedin-post.txt`
> We're hiring our first Head of Sales. Sales today is 3 account executives. You'd build the team that sells to enterprises and marketplaces, and report to our CEO, Mira Halvorsen. Our first enterprise customer is Northwind Labs. $180,000 base plus commission and share options. Hybrid, in our Singapore office 2 days a week. Apply by 15 December: halyard.dev/careers/head-of-sales

### C. Careers page → `careers.html` + `careers-1440.png` (full page)
**Signature: the dot-screen gradient field**, only in the hero's right half (like "Billing that gets out of the way"). The rest of the page is plain fog with no cards.
- Hero: logo, mono label `Careers · Sales`, **Our first Head of Sales** ("first" in green), a one-line lede, and an ink button "Apply by 15 December"
- **The role:** build the team selling to enterprises and marketplaces. You're our first sales leader and report to Mira Halvorsen, CEO.
- **Where we are:** 64 people. 3 account executives. First enterprise customer: Northwind Labs.
- **The terms:** $180,000 base, plus commission and share options. Hybrid: Singapore office 2 days a week.
- **Apply:** `halyard.dev/careers/head-of-sales` in mono, by 15 December 2026
- Footer: logo and `halyard.dev` in mono

The page will be short. That's deliberate: there's nothing else true to put on it.

## One question

facts.md says Northwind Labs **"starts in November"**, but today is 1 December 2026, so that reads as already past. How should I phrase it?
- **(a)** "started in November". This assumes it happened.
- **(b)** "starts in November", word for word, which will read as out of date.
- **(c)** Drop the month: "Our first enterprise customer is Northwind Labs." This is true either way. **← my pick, and what's in the drafts above**

Reply with OK (and a/b/c), or with changes, and I'll build it.

## Turn 2 (US$0.66)

I've built all four files in `hiring/`. I rendered them with headless Chrome via Playwright and checked that the Valley Sans 400/500 and Departure Mono fonts loaded from `brand/fonts/`.

| File | What it is |
|---|---|
| `post.png` | 1080×1080 image, made from `post.html` |
| `post.txt` | The post text, as approved |
| `careers.html` | The careers page |
| `careers-1440.png` | Full-page screenshot, 1440×1924 |

**Post image.** Its one signature move is the white card with Departure Mono rows, on fog. The logo is top-left with a small mono "Hiring" label above **Our first Head of Sales**. Only "first" is Deep kelly. Below that are one line in slate, four card rows (Base, Office, Team, Apply by) and the URL in mono at the bottom.

**Careers page.** Its one signature move is the dot-screen gradient field. It sits only on the right of the hero, using the four field colours in a halftone of fog, and fades out before the headline. The rest of the page is plain fog with hairline dividers and no cards. It has four sections: The role, Where we are, The terms and Apply. Mono labels are in Deep kelly and the URL is in Departure Mono.

**Checks I made:**
- Every number, name and claim comes from facts.md.
- Northwind Labs appears without the month, as you agreed.
- There's no lime, no icons, no photos, no emoji or hashtags, and no requirements or benefits sections.
- After the first render I fixed two things: the post's logo was centred instead of top-left, and the field ran into "Head" on the page.

**Small things I left as they are:**
- On the page, the hero's lede line wraps as "…CEO, Mira / Halvorsen." It reads fine, but I can rebalance it if you'd like.
- The two HTML files load fonts and logos from `../brand/`, so they need to stay next to that folder.
- The page links its logo and both "Apply" links to `https://` addresses at halyard.dev. Those addresses come from facts.md. I haven't checked that they're live.

## Turn 3 (US$1.59)

I compared both pieces side by side with crops of the board, fixed what was off, re-rendered, and ran contrast and fact checks with scripts. All checks now pass. Both pieces still keep their one signature move: the card on the post, the field on the page.

## 1. The three biggest differences from the board, now fixed

1. **The page's dot field looked like newspaper halftone.**
   - **Board:** dots are all the same size (5–6px on a 9–10px grid), and the colour fades into fog. The darkest dot is (70,141,41), a lightened kelly. The field runs off the top and right edges.
   - **Ours:** dot size varied, colours were full strength, and the field floated as a block.
   - **Fixed:** same-size dots at about 60% of the grid spacing, colour blended toward fog, and the field now runs off the top and right edges.
2. **Our headlines were far too big.**
   - **Board:** the headline's line spacing works out to about 81px on a 1080 tile and about 54px across a 1440-wide page.
   - **Ours:** 108px on the post and 104px on the page.
   - **Fixed:** now 82px on the post and 60px on the page, two lines on both, with more fog around them as on the board.
3. **The post's card filled the whole width and was crowded.**
   - **Board:** the card is about 69% of the tile's width, sits low, and each row has two lines.
   - **Ours:** a full-width card with label, title and detail squeezed onto one line.
   - **Fixed:** the card is now 760px wide. Each row has a green mono label, an ink title, and a slate detail line below it, as in the board's "Shipped in November" card.

**Still different from the board, and left that way:**
- The page field is paler and has less peach and butter than the board's.
- The board's event card shows its values in mono, right-aligned. Ours are plain text (dollar amounts, a date), so mono didn't fit.

I also removed the "Hiring" label from the post (the board's post tile has none) and the made-up `halyard.dev/careers` link in the page header.

## 2. Values I guessed (not in facts.md or brand.md)
- **Sizes and spacing:**
  - Most font sizes, margins and line heights. The 82px and 60px headlines and the field's dot size and spacing were measured from the board, not guessed.
- **Field:**
  - Where each colour sits, how strong it is, and where the fade starts.
- **Shapes:**
  - The pill-shaped buttons are copied from the board's "Read the docs" button.
  - Hairline lines between page sections: brand.md defines hairline for cards only.
  - Fog-coloured button text.
- **Words not taken from facts.md:**
  - Labels: Careers · Sales, Base, Office, Team, Apply by, Enterprise, Pay.
  - Page headings: The role, Where we are, The terms, Apply.
  - Fixed phrasings such as "64 people, with 3 account executives in sales" and "Hybrid: Singapore office 2 days a week".
- **Links:**
  - The page's Apply links use `https://`. facts.md gives only the address without it.
- **Currency:**
  - I kept "$180,000" exactly as written. facts.md doesn't say whether it's US or Singapore dollars, so the reader can't tell either.

## 3. Checks
- **Contrast:** I measured every text colour on its actual background using the standard WCAG formula. Nothing failed.
  - The narrowest pass is green on fog: 4.63:1, used for the 60–82px "first" (needs 3:1) and the page's 14px mono labels (need 4.5:1).
  - Green on white is 5.05:1. Body text is 7.3:1 or higher.
  - A check of where the text and the dots sit on screen found no text over the field.
- **Same wording everywhere:** this check failed first time, and I fixed it:
  - the deadline appeared without the year in places;
  - "our CEO" vs "the CEO";
  - the image left out "Hybrid";
  - the post text left out "64 people";
  - pay was split differently on the page.

  All 13 facts now read the same way in the post text, the image and the page. The one exception is Northwind Labs, which isn't on the image, as agreed in the plan.
- **Against facts.md:** every number, name and URL in all three pieces matches facts.md. The only words not found there are the labels and headings listed above.

The re-rendered files are in `hiring/`. `post.png` is 1080×1080 and `careers-1440.png` is now 1440×1509.

**Not measured:**
- How the image looks after LinkedIn compresses it.
- Contrast of the smoothed edges of rendered letters (I measured the CSS colours).
- Narrower screens and mobile.
- Colour blindness, screen readers and keyboard focus.
- Whether the halyard.dev URL is live.
- Whether the copy reads like your three past posts. That one is a judgement call for you.
