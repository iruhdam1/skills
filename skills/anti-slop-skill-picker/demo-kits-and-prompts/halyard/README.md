# Halyard demo set (14 Dec session)

The same eight scenarios as [SCENARIOS.md](../../SCENARIOS.md), rerun with Halyard, a fictional SaaS brand: deep Kelly green #2E7F0D, Valley Sans, Departure Mono. Text on green is always white.

- `kit/brand/`: brand.md (exact colours, type, logo use, look and voice), the logos, fonts with their licences (Valley Sans OFL 1.1, Departure Mono MIT) and `reference-board.png`.
- `kit/s1` to `kit/s8`: the facts for each scenario, plus `metrics.csv` (s5) and `past-posts.md` (s8).
- `prompts/`: `sN-before.txt` is the one-line before prompt; `sN-after-1.txt` to `-3.txt` are the three turns. `s2-after-4.txt` is one extra turn on the landing hero. `s3b-before.txt` and `s8b-before.txt` ask for post images: the first befores said "posts", and both models wrote text only. The s3 and s8 post wipes use the image befores.
- `outputs.zip`: every raw before and after, exactly as each model left it, in `outputs/opus-5-5/` and `outputs/sonnet-5-5/`. Each run has `replies.md` (the model's reply to each turn, with its cost). `outputs/costs.csv` lists every turn: Opus 5.5 about US$33, Sonnet 5.5 about US$9.
- `wipes/opus/` and `wipes/sonnet/`: one before/after "magic wipe" video per scenario (s8 has the careers page and the hiring post; Opus s2 has two hero versions).
- `evidence/opus/` and `evidence/sonnet/`: the before/after sheets and stills the wipes were made from. `evidence/sonnet/opus-vs-sonnet.png` puts both models side by side.

The after steering adds four moves to the three in SCENARIOS.md: a reference board image, "name 6 AI defaults and avoid them", one signature move per slide or section, and a check against the reference.

Runs used Opus 5.5 and Sonnet 5.5 (same kits and prompts) with no harness, memory or settings.

To rerun one: copy `kit/brand` and one `kit/sN` into an empty folder, add the skill, and paste the prompts in order.

The raw outputs are zipped because the models wrote em dashes in some of them, and this folder has none. Unzip to read them.
