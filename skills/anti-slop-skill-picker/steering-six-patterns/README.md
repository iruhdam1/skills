# Steering: six patterns (14 Dec session)

The skill and agent file from the 14 Dec session "Steer AI to Design Slop-free Outputs". Both are built around six patterns: point to the source, options and a pick, list guesses and prove it, fence the scope, tune with a range, give one reason.

| File | Use it in |
|---|---|
| `steering-agents.zip` | Claude chat: Settings, Capabilities, Skills, upload the zip |
| `steering-agents/SKILL.md` | Claude Code or any agent that reads skills folders |
| `AGENTS.md` | Codex, Cursor and other agents that read an AGENTS.md |

## Using the curated skills in Claude chat

1. In Settings, Capabilities, turn on code execution and file creation.
2. Upload each skill as a zip that has a SKILL.md at its top level.
3. If an upload fails with "SKILL.md description cannot contain XML tags", open its SKILL.md and remove any angle brackets from the `description` line (for example `<path>` becomes "a path"), then zip it again.
4. A chat that is already open picks up a skill you add later, so you can run a plain prompt first and add the skills before the next turn.

Apply the skills first, then steer: skills fix the rules, steering brings your facts and your intent.
