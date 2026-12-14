# Steer it

A skill fixes the tells it knows. Steering fixes the rest: made-up facts, guesses, and "it checked" claims that weren't checked. Three moves did most of the work in our drills (week of 23 Nov 2026, 4 Claude models, one fictional brand). Full results: [SCENARIOS.md](SCENARIOS.md).

## The three moves

| Move | Say | What it caught |
|---|---|---|
| 1. Facts first | "Use only these facts." Put them in a `facts.md` | A deck went from about 80% "[TBC]" tiles to 0. A page dropped invented features and "secure" claims |
| 2. List your guesses | "List every value you guessed." | 4 to 6 invented phrases per run, on every model |
| 3. Prove it | "Show a screenshot and run the check." | Squashed buttons and sideways scroll at 390px, and a "lint passed" claim made before the check had run |

## The three turns

Paste these one at a time. Swap in your own job, files and skill.

**Turn 1: plan**

```
I'm making [the job] for [product]. The facts are in facts.md and our logo is logo.svg. Use only these facts; no invented numbers, quotes or logos.
Use the [skill] skill as it comes. List anything you change about it, and why.
Audience: [who]. Use: [what they should do]. Tone: [two words].
Before you build, tell me the sections and what each says. Wait for my OK.
If you're unsure, ask me one question at a time, with options and your pick.
```

**Turn 2: build**

```
OK, go with your picks. Build it now. Save it in this folder.
```

**Turn 3: prove**

```
List every value you guessed. Show screenshots at phone width (390px) and desktop (1440px), and run the skill's check. Fix what fails. Say what you didn't measure.
```

## Slop checklist

What fails now, from 40+ one-line runs. The old tells (purple gradients, invented metrics, 3D pies) did not show up once.

- [ ] **Sameness.** Would another model, given the same brief, make this same thing? All 4 pages used the same two buttons.
- [ ] **Default colour.** Teal or dark green with a coral accent, when no brand colour was given (27 of 32 outputs).
- [ ] **Default furniture.** A "New" pill, tracked-caps eyebrows, emoji icon cards, one coloured word in the headline, a phone mock-up on the right, three numbered steps, a dark band at the bottom.
- [ ] **Invented features and claims.** Reminders, e-signatures, "free trial", a waitlist, "1,284 responses". Plausible, and nobody checks them.
- [ ] **Placeholders that look finished.** Tidy "[TBC]" or "[XX]%" tiles.
- [ ] **The same headline.** The same facts give the same line. Write it yourself, or ask for 5 options and pick one.
- [ ] **"It checked."** Ask what it measured, and see the screenshot.

## Which model

With a skill and facts, the model matters less than the price suggests: Haiku's deck (about $0.10) matched Opus's (about $2). Sonnet was the best value: fast enough to run live and close to Opus. Costs are per run, as Claude Code reported them.

For the six-pattern version from the 14 Dec session (a skill for Claude chat and Code, plus an AGENTS.md), see [steering-six-patterns/](steering-six-patterns/README.md).
