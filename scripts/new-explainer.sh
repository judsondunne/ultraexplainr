#!/usr/bin/env bash
set -euo pipefail
if [[ $# -ne 1 ]]; then
  echo "usage: scripts/new-explainer.sh examples/<name>" >&2
  exit 2
fi
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/$1"
mkdir -p "$DEST"
cp "$ROOT/templates/explainer.md" "$DEST/README.md"
cp "$ROOT/templates/explainer.html" "$DEST/explainer.html"
echo "wrote $DEST/README.md and $DEST/explainer.html"
