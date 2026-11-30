#!/usr/bin/env bash
# Link this repo as the explain-anything skill.
# Paths checked 2026-11-30:
#   Claude Code: ~/.claude/skills/<name>/SKILL.md
#     https://code.claude.com/docs/en/skills
#   Codex: ~/.agents/skills and $REPO/.agents/skills
#     https://learn.chatgpt.com/docs/build-skills.md
#   Older Codex: ~/.codex/skills
#     loader still scans $CODEX_HOME/skills (deprecated), usually ~/.codex/skills
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"

link() {
  local dest="$1"
  mkdir -p "$(dirname "$dest")"
  ln -sfn "$ROOT" "$dest"
  echo "linked $dest -> $ROOT"
}

link "$HOME/.claude/skills/explain-anything"
link "$HOME/.agents/skills/explain-anything"
link "$HOME/.codex/skills/explain-anything"

mkdir -p "$ROOT/.claude/skills" "$ROOT/.agents/skills"
ln -sfn ../.. "$ROOT/.claude/skills/explain-anything"
ln -sfn ../.. "$ROOT/.agents/skills/explain-anything"
echo "repo-local .claude/skills and .agents/skills point at the repo root"
