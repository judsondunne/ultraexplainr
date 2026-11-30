# Explain anything

This file is the fallback for agents that do not load `SKILL.md`.

If the user wants an explanation of a codebase, a bug, a feature, or a change they made, follow `SKILL.md` and the files it points at under `references/`. Do not implement the change unless they ask for that separately.

Write a ledger. Mark anything you did not read or run as `[unverified]`. Run `python3 scripts/slop-lint.py` on the prose before you deliver it. When the work is Judson Dunne's, read `references/voice/samples/judson-about.md` and write in that rhythm.

The worked example is `examples/map-clustering/`. Two smaller ones, text only, are `examples/ui-state/` and `examples/prompt-cache/`.
