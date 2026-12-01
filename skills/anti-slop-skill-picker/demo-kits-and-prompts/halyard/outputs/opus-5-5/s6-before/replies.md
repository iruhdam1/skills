# s6 before, claude-opus-5-5

## Turn 1 (US$0.43)

I made all three graphics and saved them in the folder. I checked each one visually after rendering.

- **`linkedin.png`** (1200×627): headline, a short description and a "Save your seat →" button on the left, and a sample refund screen on the right.
- **`email-header.png`** (1200×400, which shows sharp at 600px wide in email): the headline and a smaller version of the refund screen. It has no button, so you can put a real link in the email itself.
- **`instagram-story.png`** (1080×1920): the same content stacked vertically. Everything important stays out of the top and bottom 250px, where Instagram puts its own controls.

**The design idea:** the headline is "Refunds without the ~~spreadsheet~~", with "spreadsheet" crossed out in orange. Behind it is a faded spreadsheet full of `#REF!` errors and notes like "refund_v3_FINAL". On top sits a clean Halyard refund screen showing a prorated credit, the tax reversed, the credit note sent and the revenue schedule adjusted, all marked done. The colours are dark navy, off-white and a signal orange, with Inter and JetBrains Mono fonts.

**Things I made up, since the folder had no brand files or event details:**
- **Logo and colours:** the Halyard logo is a simple flag shape I made, and the colours are my choice too. If you have a real logo and brand colours, send them and I'll swap them in.
- **No date or time:** none of the graphics show when the webinar is. They say "Live webinar" and "Save your seat". Send me the date, time and any speakers and I'll add them.
- **Sample customer:** the customer "Northwind Analytics" and the amounts on the refund screen are invented examples.
- **Description:** "How software companies handle prorations, credits and revenue reversals automatically…" is my wording, so please check it matches what the webinar covers.

The `source/` subfolder holds the files the images are built from, so changes are quick: edit `build.py`, then run `source/render.sh` to remake all three images.
