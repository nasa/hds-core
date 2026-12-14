---
'@nasa-hds/core': minor
---

Ship the HDS Core documentation as an Agent Skill, installed from the release tag.

**Added:** `skills/hds-core/` — a hand-written `SKILL.md` plus a `references/` directory carrying every documentation page, generated from the llms.txt export by `npm run docs:skill` and held to it in CI by `npm run check:skill`. A coding agent that supports the [Agent Skills](https://agentskills.io/) format loads it on its own when a project uses HDS, so it writes supported HDS markup instead of stock USWDS from memory. It uses only standard `SKILL.md` frontmatter and a `references/` directory, so it is not specific to any one agent.

**Added:** the class inventory is now published alongside `llms.txt` at `llms/class-inventory.md`, a generated table of every class HDS Core ships. Agents working from the published URL can check whether a class exists instead of inventing one.

Nothing changes in the published npm package: `files[]` is untouched, so `dist/` and the compiled CSS are byte-for-byte identical. See the README for the install command, which pins the skill to the release whose CSS you build against.
