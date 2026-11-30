# Skills for designers who build

[![skills.sh](https://www.skills.sh/b/iruhdam1/skills)](https://skills.sh/iruhdam1/skills)

![Skills for designers who build](assets/hero.png)

Agent skills for designers, product managers, and builders shipping with AI.

Agents don't have design judgment. They build a page at 1280 and call it done while it breaks at 390. They'll "clean up" your optically-aligned logo row into a grid that looks worse. And every new session, you re-type the same context you typed yesterday.

These skills bake that judgment — and your context — into the agent.

Built by [Madhuri Maram](https://madhurimaram.com), designing AI-native products since 2024 — most recently as Head of Design & Product + Product Builder at Aampe, an agentic MarTech company acquired by MoEngage. Everything here comes from shipped work: an LLM copy engine's first-pass quality pushed from 70–75% to 90–95% — with agent QA (Label Buddy) validating 100K copy lines behind it — 7+ working prototypes validated with real customers, and Tiny Design Shop — a store of templates and browser tools she builds herself, run solo with agents. The full record is at [madhurimaram.com/work/ai](https://madhurimaram.com/work/ai).

## Install

```bash
npx skills@latest add iruhdam1/skills
```

Or manually: clone this repo and copy the folders inside `skills/` into `~/.claude/skills/` (Claude Code) or your tool's commands folder (Cursor: `.cursor/commands/`).

## Why use it?

You already know what good looks like. The agent doesn't — and it won't tell you when it's guessing. These skills turn taste into checks the agent runs every time: the brief it can't forget, the viewport it forgot to test, the logo row it shouldn't touch.

Your taste, on every run.

## Skills

- **[bake-the-brief](./skills/bake-the-brief/SKILL.md)** — Bake your context into a brief once, and never re-explain it to your agent again. Every session ends with a ledger the next one picks up.
- **[responsive-preview](./skills/responsive-preview/SKILL.md)** — See your page at mobile, tablet, and desktop before you ship it — labeled screenshots and a pass/warn/fail report.
- **[design-lint](./skills/design-lint/SKILL.md)** — ESLint for design. A strict, judged QA pass with a fixed check catalog: layout, spacing, type, tokens, accessibility, responsive.
- **[adjust-logos](./skills/adjust-logos/SKILL.md)** — Align logo rows optically, not mathematically — and stop agents from "fixing" the nudges that make them look right.
- **[diy-harness](./skills/diy-harness/README.md)** — Audit a project, score harness readiness, pick tasks, then set up only what's missing so agents stop reinventing tokens and ship rituals.
- **[anti-slop-skill-picker](./skills/anti-slop-skill-picker/SKILL.md)** — Read the repo, name what it's making (copy, UI, images, video, diagrams, charts), and get the three anti-slop resources that fit each medium, with install lines. Read-only; it never installs without asking. Comes with a [76-skill map](./skills/anti-slop-skill-picker/SKILL-MAP.md) and a [steering guide](./skills/anti-slop-skill-picker/STEERING.md).
<!-- TDS-SYNC:START -->
- **[ghost-wireframe](./skills/ghost-wireframe/SKILL.md)** — Skeleton UI / ghost wireframes with `--ghost-*` colour roles for landing chrome and loading states. Live tool at [Tiny Design Shop](https://tinydesignshop.com/tools/ghost-wireframe-generator).
- **[website-launch-checklist-prompt](./skills/website-launch-checklist-prompt/SKILL.md)** — Pre-launch audit for SEO, OpenGraph, agent readiness, AEO, and compliance. Live tool at [Tiny Design Shop](https://tinydesignshop.com/tools/launch-checklist-prompt).
- **[html-slide-presenter](./skills/html-slide-presenter/SKILL.md)** — Create or adapt self-contained HTML slides with embedded speaker notes, then present with a phone remote at [Tiny Design Shop](https://tinydesignshop.com/tools/html-slide-presenter).
<!-- TDS-SYNC:END -->

---

The full Prefix-First Design framework behind bake-the-brief lives at [prefix-first-design](https://github.com/iruhdam1/prefix-first-design). The live side-by-side responsive viewer is at [tinydesignshop.com](https://tinydesignshop.com/tools/responsive-preview/). Portable skills from Tiny Design Shop sync into this pack via the shop’s public-skills allowlist.
