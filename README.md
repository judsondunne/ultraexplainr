# explain-anything

A skill for Claude Code and Codex. You hand it a codebase, a description of what you changed, or both. It writes an explanation a stranger can follow: what the thing is, what broke, why, what you did instead, the numbers, and what is still weak.

The worked example is a fictional map. The points are fake. The clustering code and the timings are not.

![The clustering explainer, desktop](examples/map-clustering/screenshots/desktop.png)

[Open the interactive page](examples/map-clustering/explainer.html) once you are serving the repo. GitHub will show the [markdown version](examples/map-clustering/README.md) and the [static chart](examples/map-clustering/scaling.svg).

## Install

```bash
./install.sh
```

That symlinks this repo into the directories the tools scan:

- Claude Code: `~/.claude/skills/explain-anything` ([docs](https://code.claude.com/docs/en/skills))
- Codex: `~/.agents/skills/explain-anything` ([docs](https://learn.chatgpt.com/docs/build-skills.md))
- Older Codex builds: `~/.codex/skills/explain-anything`

The same links exist inside the repo at `.claude/skills/` and `.agents/skills/`, so a checkout is visible before you install it. Agents that ignore skills still get [AGENTS.md](AGENTS.md).

Ask for an explanation of a change, a bug, or a design. "Fix this" does not call the skill. The description and the cases it should and should not match are in [evals/triggers.md](evals/triggers.md).

## What it reads

`SKILL.md` is the short version. The rest sits in `references/` and is loaded when a step needs it: the spine, the workflow, the evidence rules, the voice notes, the humanizer, the layout notes, the interactive patterns.

Before it writes in my voice it reads [references/voice/samples/judson-about.md](references/voice/samples/judson-about.md), which is the about page at <https://judsondunne.com/about>, stored because I asked for it. The contact email is not in the file.

## Corpus and humanizer

`references/voice/samples/` holds the pieces the draft is supposed to sound like. Verbatim text is only there when the license allows it. Everything else is an excerpt under 25 words. The table is [SOURCES.md](SOURCES.md).

The humanizer is [blader/humanizer](https://github.com/blader/humanizer), MIT, vendored under `references/humanizer/` with its license. `technical.md` next to it is the part that matters for code: do not touch identifiers or numbers, and do not invent a detail to sound specific. Then `python3 scripts/slop-lint.py` has to pass. It passes the corpus samples and fails `scripts/fixtures/bad-chatgpt.md`.

## Run the example

```bash
node examples/map-clustering/bench.mjs
python3 -m http.server 47631 --bind 127.0.0.1
```

The bench rewrites `results.json`. If you change `cluster.mjs`, run it again and update the prose. Do not keep a number the file no longer contains.

`node scripts/smoke-test.mjs` opens the page in Chrome, clicks the grid toggle, moves the comparison slider, and writes `examples/map-clustering/screenshots/desktop.png` and `mobile.png`.

Two other topics, text only, are [a stale list render](examples/ui-state/README.md) and [a cache key that changes every call](examples/prompt-cache/README.md).

## Add a sample

See [CONTRIBUTING.md](CONTRIBUTING.md).
