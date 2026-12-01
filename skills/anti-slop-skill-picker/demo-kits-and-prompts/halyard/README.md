# Halyard demo set (14 Dec session)

The same eight scenarios as [SCENARIOS.md](../../SCENARIOS.md), rerun with Halyard, a fictional SaaS brand: deep Kelly green #2E7F0D, Valley Sans, Departure Mono. Text on green is always white.

- `kit/brand/`: brand.md (exact colours, type, logo use, look and voice), the logos, fonts with their licences (Valley Sans OFL 1.1, Departure Mono MIT) and `reference-board.png`.
- `kit/s1` to `kit/s8`: the facts for each scenario, plus `metrics.csv` (s5) and `past-posts.md` (s8).
- `prompts/`: `sN-before.txt` is the one-line before prompt; `sN-after-1.txt` to `-3.txt` are the three turns. `s2-after-4.txt` is one extra turn on the landing hero.
- `wipes/`: one before/after "magic wipe" video per scenario (s2 has two hero versions; s8 has the careers page and the hiring post).
- `evidence/`: before/after sheets and stills.

The after steering adds four moves to the three in SCENARIOS.md: a reference board image, "name 6 AI defaults and avoid them", one signature move per slide or section, and a check against the reference.

Runs used Opus 5.5 with no harness, memory or settings. In s3 and s8 the before returned text only; its wipe shows that text rendered as a page.

To rerun one: copy `kit/brand` and one `kit/sN` into an empty folder, add the skill, and paste the prompts in order.
