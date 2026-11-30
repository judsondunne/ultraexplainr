# Where the tools look

Checked 30 November 2026. Do not treat this as memory of an older layout.

## Claude Code

https://code.claude.com/docs/en/skills

- Personal: `~/.claude/skills/<name>/SKILL.md`
- Project: `.claude/skills/<name>/SKILL.md`
- Symlinked skill directories are read.

https://code.claude.com/docs/en/claude-directory says Claude Code can read `AGENTS.md` in place of `CLAUDE.md`.

## Codex

https://learn.chatgpt.com/docs/build-skills.md

- Repo: `.agents/skills` from the working directory up to the repo root
- User: `$HOME/.agents/skills`
- Admin: `/etc/codex/skills`
- System skills ship with Codex
- Symlinks are followed

The Codex loader also still scans `$CODEX_HOME/skills` and comments that path as deprecated (`codex-rs/core-skills/src/loader.rs`). That is usually `~/.codex/skills`. `install.sh` links there too.

https://learn.chatgpt.com/docs/customization/overview also lists `AGENTS.md` at the repo root and `~/.codex/AGENTS.md`.

## This repo

`install.sh` links the repo root to:

- `~/.claude/skills/explain-anything`
- `~/.agents/skills/explain-anything`
- `~/.codex/skills/explain-anything`

and points `.claude/skills/explain-anything` and `.agents/skills/explain-anything` at the repo root with a relative symlink (`../..`), so the directory name the tools see is `explain-anything`, matching the `name` field.

The Agent Skills spec (https://agentskills.io/specification) requires `name` and `description`. `name` must match the parent directory. It matches after install. The raw checkout folder may have another name. The symlink is what makes the name match.
