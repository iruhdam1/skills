# Skill map: 76 anti-slop skills

The wider map behind the picker, grouped by the job you're doing. Mapped in the week of 23 Nov 2026 from web roundups (31 skills) and a search of X posts (46; one skill was in both).

**The short version:** most skills tell the agent what not to do. Only 27 of 76 check their own output.

This map is for reading, not picking. The picker recommends only from [CATALOG.md](CATALOG.md), where every row has a verified install line. Rows here are not verified to that standard: check a repo before you install it.

## How to read it

**Level** is how hard a skill holds the agent:

| Level | What the skill ships | How well it holds |
|---|---|---|
| 1 | Words only: Markdown dos and don'ts | Followed loosely |
| 2 | Examples: before and after samples | Steers the look |
| 3 | Templates, data or tools: fixed files the agent fills in | Limits what it can do |
| 4 | Checks: scripts that measure the output and fail it | Proves the result |

**★** = a founder or PM can use it without design or code skills. **?** = not verified.

## At a glance

| Job | Skills | Level 4 | ★ |
|---|---|---|---|
| 1. Pages and product UI | 14 | 10 | 9 |
| 2. Decks | 5 | 4 | 4 |
| 3. Social posts and marketing graphics | 8 | 1 | 8 |
| 4. Motion and video | 11 | 3 | 1 |
| 5. Prototyping and design tools | 9 | 3 | 7 |
| 6. Copy and writing | 8 | 4 | 7 |
| 7. Review, UX and accessibility | 16 | 2 | 8 |
| 8. Design systems and brand memory | 4 | 0 | 3 |
| 9. Working process | 1 | 0 | 1 |
| **Total** | **76** | **27** | **48** |

## 1. Pages and product UI

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| Impeccable (Paul Bakaus) | 7 reference files, about 20 commands (/audit, /critique, /polish), a detector of about 59 rules that can gate CI | 4 | ★ | github.com/pbakaus/impeccable |
| Hallmark (Nutlope) | 50 themes, 755 photos, sloplint at 8 widths, 57 slop checks, style from screenshots | 4 | ★ | github.com/Nutlope/hallmark |
| Taste Skill (Leonxlnx) | Deals a palette, fonts and 1 of 11 heroes by business type; a stop-hook gate, at most 3 fix rounds | 4 | ★ | github.com/Leonxlnx/taste-skill |
| /awwwards (juliobsz) | Genericness test, screenshots, accessibility and speed checks; a critic loop until every score is 8/10 or higher | 4 | ★ | github.com/juliobsz/skills |
| anti-slop-design (@Grafigator) | Asks questions and researches top designers before designing; lint script, MCP | 4 | ★ | github.com/MRaheel25/anti-slop-design |
| avoid-ai-design | Detector for the tells of AI-made design | 4 | ★ | github.com/funboy322/avoid-ai-design |
| stageshow (benjitaylor) | Apple-style launch demos that place your product inside 16 known apps | 4 | ★ | x.com/0xCodila/status/2117394775099777255 |
| ui-craft (@educalvolpz) | Rules across 12 areas, presets, templates, CLI, evals | 4 | | x.com/clawdbot67/status/2034724379771511118 |
| design-taste (madebymustafa) | 24 style skills with before and after HTML and a validate script | 4 | | github.com/madebymustafa/design-taste |
| glowup (@Katlaszlo) | Product-design rules for CLIs and agent tools, before and after, evals | 4 | | github.com/katrinalaszlo/glowup |
| frontend-design (Anthropic) | Pick 1 extreme direction from 11 before coding; avoid Inter and purple gradients | 1 | ★ | github.com/anthropics/skills |
| UI UX Pro Max | Search over 80 styles, 194 palettes, 74 font pairs; writes a design system | 3 | ★ | |
| Refactoring UI audit | Audits hierarchy, spacing, shadows, palette; sample dashboard | 2 | | |
| baseline-ui (ibelick) | Short firm Tailwind rules; a directory of about 620 skills | 1 | | |

## 2. Decks

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| slides-skill (Rich627) | The agent writes content only; a fixed renderer does layout and a contact sheet catches overflow | 4 | ★ | github.com/Rich627/slides-skill |
| guizang-ppt-skill (@op7418) | Magazine and Swiss-style HTML decks with validators | 4 | ★ | github.com/op7418/guizang-ppt-skill |
| ppt-master | Natively editable PPTX; templates, Python pipeline, validators | 4 | ★ | github.com/hugohe3/ppt-master |
| open-slide | Each slide is a React component; themes, evals | 4 | | github.com/open-slide/open-slide |
| frontend-slides | 3 style previews, then a 1920x1080 HTML deck from 34 template packs | 3 | ★ | |

## 3. Social posts and marketing graphics

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| guizang-social-card-skill (@op7418) | Carousel cards and matching covers, 28 layouts, validator. Leans to Chinese platforms | 4 | ★ | github.com/op7418/guizang-social-card-skill |
| baoyu-skills (@dotey) | Covers, infographics, card series, article illustrations; 23 skills | 3 | ★ | github.com/JimLiu/baoyu-skills |
| opengraph-creator | OG image generator, CLI and studio | 3 | ★ | x.com/x399Shan/status/2062047073470750983 |
| hiapi-brand-kit-skill | SVG logo, palette, mockups, brand book; needs a paid API key | 3 | ★ | github.com/HiAPIAI/hiapi-brand-kit-skill |
| theme-factory (Anthropic) | 10 preset themes with palettes and fonts | 3 | ★ | github.com/anthropics/skills |
| Goose Ads (@shivsakhuja) | Remakes competitors' paid ads in your brand | ? | ★ | x.com/shivsakhuja/status/2069555578872254785 |
| canvas-design (Anthropic) | Posters as PNG or PDF; ships fonts | 1 | ★ | github.com/anthropics/skills |
| brand-guidelines (Anthropic) | Applies brand colours and fonts to outputs | 1 | ★ | github.com/anthropics/skills |

## 4. Motion and video

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| HyperFrames (HeyGen) | The agent writes HTML that renders to MP4; 29 skills, templates, checks | 4 | ★ | github.com/heygen-com/hyperframes |
| motion-skills (iart-ai) | 56 skills; the agent checks its own frames | 4 | | github.com/iart-ai/motion-skills |
| Scroll-Craft (Nate Herk) | Scroll sites with anti-repetition gates and headless contrast checks | 4 | | |
| Motion AI Kit | Skill plus MCP for the Motion library | 3 | | |
| reanimate | Recreates animations from sites or GIFs as CSS, GSAP or Three.js | 3 | | x.com/aiflowdaily/status/2116600240702632366 |
| Emil Kowalski skills | Easing flowchart, 100 to 300ms durations; review-animations returns Block or Approve | 1 | | github.com/emilkowalski/skills |
| jakubkrehel/skills (better-ui) | Exact polish values; now 14 skills including a WCAG 2.2 check | 1 | | |
| LottieFiles motion-design | Timing, easing, choreography, with pattern recipes | 2 | | github.com/LottieFiles/motion-design-skill |
| gsap-skills (official) | GSAP rules plus framework examples | 2 | | github.com/greensock/gsap-skills |
| swiftui-microinteractions | SwiftUI springs, haptics and gestures, with demo GIFs | 2 | | github.com/iAmVishal16/swiftui-microinteractions |
| Remotion skills (official) | Remotion best-practice rules for video | 1 | | github.com/remotion-dev/skills |

## 5. Prototyping and design tools

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| Open Design (@OpenDesignHQ) | Open alternative to Claude Design; 100+ design systems, validators | 4 | ★ | github.com/nexu-io/open-design |
| opendesign (@mankaff_) | Claude Design's approach as 10 skills, validate script | 4 | ★ | github.com/manalkaff/opendesign |
| huashu-design (@AlchainHust) | HTML prototypes, decks, MP4 and PPTX on 20 design philosophies; lint, design-gate hook | 4 | ★ | github.com/alchaincyf/huashu-design |
| baoyu-design / open-artifact (@dotey) | Local mockups, wireframes and decks with point-and-edit and Figma import | 3 | ★ | github.com/JimLiu/baoyu-design |
| superdesign-skill | Explores several UI directions on a canvas before coding | 3 | ★ | github.com/superdesigndev/superdesign-skill |
| Stitch skills (Google Labs) | design-md, enhance-prompt for the Stitch MCP | 3 | ★ | github.com/google-labs-code/stitch-skills |
| Figma skills | 16 skills for the Figma MCP | 3 | | |
| playground (Anthropic) | Single-file interactive explorers with live controls | 1 | ★ | |
| Designer Skills | 63 skills in 8 plugins, including prototyping and testing | 1 | | |

## 6. Copy and writing

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| avoid-ai-writing | Checks and rewrites AI writing patterns; CLI linter | 4 | ★ | github.com/conorbronsdon/avoid-ai-writing |
| slopkit / slopbeth (@synopsi) | Cuts padding, keeps facts; lint and cadence scores | 4 | ★ | github.com/ehmo/slopkit |
| marketingskills (@coreyhainesco) | /copywriting and /copy-editing within 53 marketing skills, with checks | 4 | ★ | x.com/coreyhainesco/status/2035847250761666944 |
| sepia | De-AI rules for fiction, with a checker | 4 | | x.com/MorelMatth66161/status/2101296982362907016 |
| stop-slop (Hardik Pandya) | Banned phrases and structures, a 5-part score out of 50 | 2 | ★ | github.com/hardikpandya/stop-slop |
| no-ai-slop (@petergyang) | Removes 20+ AI writing patterns | 1 | ★ | github.com/petergyang/no-ai-slop |
| unslop (@poteto) | Cuts em dashes, comparisons and padding | 1 | ★ | skills.sh/cursor/plugins/unslop |
| Humanizer | Rewrites AI tells in prose | 1 | ★ | github.com/blader/humanizer |

## 7. Review, UX and accessibility

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| AccessLint | WCAG 2.1 A/AA checks, reviewer agent, MCP | 4 | | |
| growth-design-review (@woakin) | Reviews UI against psychology frameworks, with a validator | 4 | ★ | github.com/woakin/growth-design-review |
| Vercel Web Interface Guidelines | 100+ rules (accessibility, forms, focus, motion), file:line findings | 1 | | |
| web-quality-skills (Addy Osmani) | Core Web Vitals, WCAG 2.2 and SEO via Chrome DevTools | 3 | ★ | x.com/stretchcloud/status/2108285048659017822 |
| ux-audit-skill (@EliaAlberti) | Screenshots in; severity-rated findings on annotated screens | 3 | ★ | github.com/EliaAlberti/ux-audit-skill |
| GStack (Garry Tan) | Scores design 0 to 10, flags generic AI patterns | 3 | | github.com/garrytan/gstack |
| UX Heuristics (wondelai) | Nielsen and Krug with severity scores; 96 example prompts | 2 | ★ | |
| ux-audit-skill (@TommyHoliday) | Checks against 102 UX laws and heuristics | 1 | ★ | github.com/thomasveit89/ux-audit-skill |
| ux-audit (jezweb) | Walks core flows like a real user | 1 | ★ | github.com/jezweb/claude-skills |
| crowd-check | Simulates 8 to 200 personas; heatmaps and funnel | 1 | ★ | github.com/easiblu/crowd-check |
| Anthropic design plugin | Critique, accessibility review, handoff, research synthesis | 1 | ★ | |
| accessibility-linter (@designedbysom) | Conversational accessibility review while you design | 1 | | github.com/designedbysom/accessibility-linter |
| /accessibility-review (Figma) | WCAG 2.2 AA on Figma frames, fixes on the canvas | ? | | figma.bot/4hG51Ms |
| swift-accessibility | 16 SwiftUI/UIKit rules; writes XCTest audits | 1 | | github.com/wearekanso/agent-skills |
| iOS-Accessibility-Audit-Skill | Audit-only WCAG checks for SwiftUI | 1 | | github.com/ramzesenok/iOS-Accessibility-Audit-Skill |
| wp-accessibility-claude-skill | WCAG 2.1 AA for WordPress themes | 1 | | github.com/xonack/wp-accessibility-claude-skill |

## 8. Design systems and brand memory

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| design.md (Google Labs) | DESIGN.md format for describing a design system to agents; CLI | 3 | ★ | skills.sh/google-labs-code/design.md |
| Interface Design | Saves spacing, type and colour decisions to system.md; 2 example systems | 2 | ★ | |
| awesome-design-md (VoltAgent) | DESIGN.md write-ups for 50+ brands | 2 | ★ | x.com/DataChaz/status/2039637735523409977 |
| awesome-claude-design | 28+ DESIGN.md files in 9 aesthetic families | 2 | | |

## 9. Working process

| Skill | What it does | Level | ★ | Link |
|---|---|---|---|---|
| superpowers (obra) | Brainstorm, write plans, verify before calling it done | 1 | ★ | github.com/obra/superpowers |

## What the map says

- **Bans decay.** Ban Inter and purple gradients, and every agent lands on the same next default.
- **Looks are dealt from a menu.** 11 directions, 50 themes, 28 layouts: less generic, but someone else's taste.
- **Words alone are followed loosely.** The leaders (Impeccable, Hallmark, Taste) all added code that fails the output.
- **Examples steer, numbers limit, checks prove.** "100 to 300ms" gets followed; "feel premium" doesn't.
- **Memory is rare.** Without saved decisions, output 10 drifts from output 1.
- **No skill knows your brand.** Even the social-post skills deal their own layouts.

Empty Link cells: no link checked yet. Search the name on GitHub or skills.sh.
