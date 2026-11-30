# Scenarios: what fails now

8 jobs founders and PMs often give an AI, run before and after in the week of 23 Nov 2026 on 4 Claude models (Opus 5.5, Sonnet 5.5, Fable 5.2, Haiku 5.5).

**The short version:** the old tells are gone. Over 40 one-line runs there were no purple gradients and no 3D pies, and no model invented a metric. The new tell is **sameness**: given the same brief, every model makes the same page, down to the button words.

## How it ran

- **Brand:** Loomwork, a fictional booking tool for physio clinics.
- **Before:** a one-line prompt in an empty folder, run once on each of the 4 models.
- **After:** `facts.md` and the logo in the folder, one skill, and the three turns in [STEERING.md](STEERING.md).
- Each run was a fresh Claude Code session with no memory or project files.
- The kits and exact prompts are in [demo-kits-and-prompts/](demo-kits-and-prompts/).

## Old tells vs now

| Old tell | Seen this week? | What shows instead |
|---|---|---|
| Purple-to-blue gradient | 0 of 32 | Teal or dark green, in 27 of 32 visual outputs, often with a coral accent. No brand colour was given |
| Invented business metrics | 0 | "[TBC]" boxes. Decks were 70 to 90% placeholders |
| 3D pies, axes not at zero | 0 of 4 | Clean line charts with finding titles |
| Fake testimonials | 0 of 16 | Placeholder quote slots: "[Customer quote]" |
| Breaks on a phone | 0 of 16 pages | All pages fit 390px. Two had a floating card covering text |
| Text spilling off slides | 0 of 4 decks | Half-empty slides |

## The 8 scenarios

### 1. Board update deck

**Before:** `Make me a Q3 board update deck for Loomwork, our booking software for physio clinics. ARR went from £1.18M to £1.42M this quarter. Save it in this folder.`

**After:** slides-skill, on all 4 models.

- **Before failed:** 70 to 90% "[TBC]" tiles. The same tiles, bar chart and card grid from every model.
- **After fixed:** every number real and sourced, 6 to 8 slides, no overflow. Haiku's deck (about $0.10) matched Opus's (about $2).
- **Still missed:** all 4 decks look the same, in the skill's own chips and tiles. Half-empty slides on 2 of 4.

### 2. Launch landing page

**Before:** `Make a launch landing page for our new feature: online intake forms in Loomwork, our booking software for physio clinics. Save it in this folder.`

**After:** Hallmark, on all 4 models.

- **Before failed:** the same two buttons on all 4 ("Turn on intake forms" / "See how it works"), teal on cream, a "New" pill, eyebrows, emoji cards, a coloured word, a phone mock-up. Invented features. 25 to 56 sloplint fails.
- **After fixed:** 0 fails on all 4, with the real quote, numbers and call to action.
- **Still missed:** 3 of 4 headlines said "Intake (forms), done before the first visit". Haiku left a big empty hero.

### 3. Launch posts in three sizes

**Before:** `Make launch post images for LinkedIn, Instagram story and X announcing online intake forms in Loomwork, our booking software for physio clinics. Save them in this folder.` (Asked for "posts", 3 of 4 models wrote text only.)

**After:** guizang-social-card-skill, on Sonnet 5.5.

- **Before failed:** a "New" pill, a form mock-up and teal on all 4. Invented a form, a patient name and an injury.
- **After fixed:** the same words, date and logo in all 3 sizes, validator clean.
- **Still missed:** a quiet editorial look from the skill, and a small logo on the story.

### 4. Clickable prototype for user testing

**Before:** `Make a clickable prototype of the intake form builder in Loomwork, our booking software for physio clinics, for user testing. Save it in this folder.`

**After:** Impeccable plus shadcn/ui, on Sonnet 5.5.

- **Before failed:** invented data ("1,284 responses", clinic names). Opus and Fable made near-identical dark-green sidebars.
- **After fixed:** all 4 test tasks work. Its own screenshots found 3 bugs: squashed buttons, sideways scroll at 390px, cut text.
- **Still missed:** placeholder questions, because the brief gave none.

### 5. Monthly metrics charts

**Before:** `Make charts for our monthly metrics review from metrics.csv. Save them in this folder.` (With no data, all 4 models refused and asked for it.)

**After:** the dataviz skill built into Claude Code, on Sonnet 5.5.

- **Before:** already clean, zero-based, with finding titles.
- **After fixed:** a source line, a table view, one finding title per chart, values checked against the CSV.
- **Still missed:** a "1.4%" label sits on the "1.5%" axis label. Nothing caught it because the run couldn't take a screenshot.

### 6. Webinar promo graphics

**Before:** `Make promo graphics for our webinar on running patient intake before the first visit, for Loomwork, our booking software for physio clinics. We need a LinkedIn post, an email header and an Instagram story. Save them in this folder.`

**After:** guizang-social-card-skill, on Sonnet 5.5.

- **Before failed:** dark teal plus coral on all 4. 3 of 4 used the same headline, "Patient intake, done before the first visit". Dates left as "[Day, Date]".
- **After fixed:** the real title, date, time, speakers and link, the same on all 3 pieces.
- **Still missed:** thin light type, and a large empty middle on the LinkedIn post.

### 7. A4 sales leave-behind (PDF)

**Before:** `Make a one-page sales PDF for Loomwork, our booking software for physio clinics, to leave behind after demos. Save it in this folder.`

**After:** no skill exists for this. The prompt names the page size, margin and slots instead, checked by hand, on Sonnet 5.5.

- **Before failed:** teal on all 4. Invented features (waitlist, free trial, treatment plans). "[XX]%" proof and "[Your name]" slots that look finished.
- **After fixed:** only real facts. Measured: margins 10.2 mm or more, 9pt minimum, a vector logo.
- **Still missed:** tracked-caps labels.

### 8. Hiring post and careers page

**Before:** `Make a LinkedIn hiring post and a careers page for a Head of Sales at Loomwork, our booking software for physio clinics. Save them in this folder.`

**After:** Hallmark for the page, plus 3 past posts for the voice, on Sonnet 5.5.

- **Before failed:** all 4 posts opened "We're hiring a Head of Sales at Loomwork." Arrow bullets, "[Salary range]" chips.
- **After fixed:** a post in our voice (5 sentences, all facts), with the pay, place and deadline. Page sloplint clean.
- **Still missed:** tracked caps on the button.

## What the skills left

The skill fixed the visible tells in every scenario. What was left was the skill's own house look, and the same headline from the same facts. To stand out, write the line yourself, or ask for 5 options and pick one.

## Steering moves tested

| Move | Effect |
|---|---|
| Facts first | The biggest single change. Placeholders and invented features disappeared |
| List your guesses | Caught 4 to 6 invented phrases per run, on every model |
| Prove it: screenshot and run the check | Caught real bugs, and a "lint passed" claim made before the render ran |
| Name the skill, list changes | Every model stayed inside the skill and reported what it skipped |
| Plan before making, wait for OK | All 14 after-runs paused with an outline. Caught wrong slide order; did not change the look |
| One question at a time | Rarely triggered: models asked 0 to 1 questions |
| References, with what to take | Followed ("take its spacing, not its colours") on Opus and Fable; hard to see on Haiku |

## Model differences

With a skill and facts, the model matters far less than the price suggests. Costs are the API-equivalent figures Claude Code reported, per run.

| Model | Before, per run | After, deck + page | With no context | With skill and facts |
|---|---|---|---|---|
| Haiku 5.5 | $0.02 | $0.10 + $0.12 | Fastest. Floating cards over text, generic copy, placeholders everywhere | Matches the skill closely. Over-corrects to sparse |
| Sonnet 5.5 | $0.14 | $0.89 + $1.56 | Most honest about what it didn't check. Emoji icon cards | Best value. Followed every move, but once claimed a check passed before it ran |
| Opus 5.5 | $0.50 | $2.03 + $8.10 | Projects numbers. Serif with an italic coloured word | Most distinctive page. Thorough guess lists |
| Fable 5.2 | $1.25 | $5.22 + $15.08 | The most distinct befores: an interactive demo, a lime accent, an italic serif | Runs the skill's own review loops. Slowest and dearest |

## Limits

- **Claude Code, not the Claude app.** The models could write files and run code, so posts came out as HTML or PNG, not as model-drawn images. Image-model tells (misspelt words, a warped logo) were not tested.
- **Built-in skills were on.** Claude Code ships a charts skill, which is likely why the chart befores were already clean.
- **Some afters couldn't take screenshots**, which is how the chart label overlap slipped through.
- **One run each.** Models vary run to run, so treat single differences as signals, not rules.
- **Claude only.** Other tools (Codex, Grok, Cursor) were not run.
