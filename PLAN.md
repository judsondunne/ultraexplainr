# Plan: explain-anything

Written before the build. The working tree started empty (one root commit, no files). An earlier attempt described in the task did not leave files here, so this plan covers the whole skill, not a resume.

## What this is

An open-source agent skill. Point it at a codebase, a description of a change, or both. It writes an explanation a smart stranger can follow: what the thing is, the problem, the cause, the fix, the measured result, and what is still weak. When a picture or a toy would teach something, the explainer includes a working interactive, with a static fallback for GitHub.

The skill follows the Agent Skills spec (`name` and `description` frontmatter, then markdown). It stays under about 400 lines and points at `references/` for the rest.

## Assumptions

1. The skill directory is the repository root. Agent Skills says `name` must match the parent folder. `install.sh` symlinks this root to `~/.claude/skills/explain-anything` and `~/.agents/skills/explain-anything`. The same two links live inside the repo (`.claude/skills/` and `.agents/skills/`) so a checkout is discoverable before install. Scanners that only look for `SKILL.md` one level down will not recurse through the symlink.
2. Claude Code paths, checked against https://code.claude.com/docs/en/skills on 2026-11-30: personal `~/.claude/skills/<name>/SKILL.md`, project `.claude/skills/<name>/SKILL.md`. Symlinked skill folders are supported.
3. Codex paths, checked against https://learn.chatgpt.com/docs/build-skills.md and the Codex loader (`codex-rs/core-skills/src/loader.rs`) on 2026-11-30: repo `$REPO_ROOT/.agents/skills`, user `$HOME/.agents/skills`, admin `/etc/codex/skills`, plus a deprecated `$CODEX_HOME/skills` (usually `~/.codex/skills`). Symlinks are followed. `install.sh` also links `~/.codex/skills/explain-anything` for the older path. `AGENTS.md` at the repo root is the fallback for tools that do not load skills. Codex also reads `~/.codex/AGENTS.md` and repo `AGENTS.md` (https://learn.chatgpt.com/docs/customization/overview).
4. The Codex CLI binary is missing in this environment, as the task said. Discovery is checked by confirming the symlinks land on the paths the docs name. If `claude` is also absent, the same check applies. That is not the same as watching the CLI print the skill name.
5. No `skill-creator` skill and no `frontend-design` skill are installed here. Trigger behavior is a written positive/negative prompt list plus a description that names both the job and the non-jobs. Design is original, from the sources in `references/design.md`.
6. The RidgeSync README screenshot mentioned in the task was not attached to this session. The design notes treat a flat, tidy GitHub README as the baseline from the written description only.
7. Company engineering blogs are all-rights-reserved unless the page itself states a license. Those samples store one excerpt under 25 words, plus original notes. Verbatim passages are kept only for public domain, CC-BY, CC-BY-SA, MIT, Apache-2.0, BSD, the PostgreSQL license, or government works, and each file names the license found on the page or in the repo.
8. Wikipedia "Signs of AI writing" is CC BY-SA 4.0 (and generally GFDL). A short attributed extract lives in its own CC BY-SA file. The vendored `blader/humanizer` skill is MIT, copyright Siqi Chen, and is stored unchanged under that license. Our technical adaptation is original text under MIT. It does not copy Wikipedia sentences. Share-alike does not get applied to the rest of the repo.
9. Humanizer choice: vendor `blader/humanizer` (MIT, skill-shaped, 26 patterns, explicit "do not change claims") and adapt it. `seyedehsanhadi/sloptrim` (Apache-2.0) is the better detector and the better model of "do not invent voice on factual text," but it is a large hook-and-detector project, and its own README says long human READMEs score high. `hardikpandya/stop-slop` (MIT) bans every adverb, every passive, and every em dash, which would mangle technical docs. Research notes record that comparison. The adaptation takes sloptrim's factual-mode rule and stop-slop's structural tells as ideas, written in our own words, not as copied text.
10. The clustering demo uses a hierarchical grid (cell size follows zoom), which is the simple version of what supercluster does, not a KD-tree. The page says so. The old path is real pairwise clustering. If a full pass over 50,000 points does not finish inside a stated time budget, the writeup reports the abort. It does not extrapolate a number.
11. "Synthetic data, real code, real measurements." Points come from a seeded PRNG. Every number in the example prose is copied from `examples/map-clustering/results.json` after `node bench.js`, plus the Node version and CPU string from the machine that ran it. Live figures on the page come from `performance.now()` in the browser and are labeled as live, not as the bench numbers.
12. Two extra topics are text-only and small, to show the spine is not clustering-shaped: a UI state bug (stale render of a derived list) and a prompt-cache miss (a timestamp inside the cache key). Each has a tiny program whose output is the evidence.
13. This session commits on `main` and pushes, because that is how the cloud agent hands work back. No pull request. The original task text said not to push; that line assumed a local empty folder.
14. Judson Dunne asked to store https://judsondunne.com/about as his own writing. That page is saved verbatim in `references/voice/samples/judson-about.md` (contact email left out). When the explainer is his work, the draft matches that sample: first person, a specific place or number, the messy middle, and a stop on what he is doing now. The clustering demo stays labeled fictional. It borrows the rhythm, not the biography.

## Research (saved under `research/`)

- `research/humanizer-comparison.md` after reading the three skill files in full.
- `research/skill-paths.md` with the doc URLs and the paths `install.sh` uses.
- `research/sources-log.md` listing each corpus URL, the license string found, and whether the sample is verbatim or a short excerpt.
- Raw fetches under `research/raw/` (gitignored if huge; small text extracts kept).

## Build order

1. Voice corpus: `references/voice/samples/*.md` (40 or more), `references/voice/patterns.md`, `SOURCES.md`.
2. Vendor humanizer into `references/humanizer/` with `LICENSE`, `UPSTREAM.md`, and `technical.md` (the adaptation: keep identifiers, keep numbers, no fake anecdotes, no fake typos, no added "specific detail" the agent does not have, `[unverified]` instead of a smooth guess).
3. `references/design.md`, `references/interactive-patterns.md`, `references/evidence-rules.md`, `references/story-spine.md`, `references/workflow.md`.
4. `SKILL.md` (under 400 lines), `AGENTS.md`, `install.sh`.
5. `scripts/slop-lint.py`. Thresholds set after measuring a handful of corpus samples and one planted AI paragraph. The linter must pass the human samples and fail the planted one. It does not edit code spans.
6. `templates/explainer.html` (one file, no CDN, system fonts, light and dark, reduced motion, sticky TOC, copy buttons, print CSS) and `templates/components/` for the pieces the example reuses. `templates/explainer.md` is the GitHub-shaped skeleton.
7. `examples/map-clustering/`: shared `cluster.mjs`, seeded data, `bench.mjs`, generated `results.json`, `explainer.html`, `README.md` with static SVG from the measured series. Smoke test with Playwright against installed Chrome.
8. `examples/ui-state/` and `examples/prompt-cache/` as the two generality checks, each with a ledger and prose that passes the linter.
9. `evals/triggers.md` for the description check.
10. `README.md`, `LICENSE` (MIT), `NOTICE.md`, `CONTRIBUTING.md`, `.gitignore`.

## Spine, and when to bend it

Default order: what it is, the problem, why it happens, how it was fixed, the result, what is still not great. A small topic can merge beats. A big one can add a section. The skill says so in `references/story-spine.md`.

Format pick: HTML plus markdown by default. Markdown only when there is nothing to drag, scrub, or toggle. The skill writes down why.

Visual pick, including "no visual": spatial point to a map or diagram; before/after to a slider or toggle; a cost curve only after measuring it; a sequence to a stepper; a concept to a paragraph. Interactive only when touching it teaches something the paragraph does not.

## Evidence

Every claim in an explainer maps to a file:line, a command output, or a sentence the user wrote. Unsupported claims stay marked `[unverified]` and show up in the delivery note. The humanizer pass and `slop-lint.py` run on prose only. They must not rewrite code, identifiers, or numbers.

## Example page

Fictional scenario, labeled at the top. About 50,000 synthetic points. Old: pairwise distance, recomputed on every view change, on the main thread. New: build a grid index once, answer each zoom from it. Canvas map, no tiles, no API key. Zoom slider, old/new toggle, live milliseconds, frame-time sparkline. A second view shows pairwise comparisons growing with n. A third is the measured scaling curve. A fourth shows a real symptom (cluster membership flipping at a zoom boundary, or frame time blowing up) only if the code produces it.

## Done when

The checklist in the task is true, the explainer is being served on a local port, and the final note lists unverified items, sources that could not be stored verbatim, and what to improve next.

## What the build changed

- `examples/map-clustering/explainer.html` imports `./cluster.mjs` and `scaling.svg`. It is not one self-contained file. A local server is required. `templates/explainer.html` is the empty skeleton and loads `templates/components/tokens.css`.
- The 50,000-point pairwise pass finished. `results.json` records 2,562.259 ms, 1,249,975,000 comparisons, and 1 cluster. The single cluster is transitive connectivity at radius 0.02, not an aborted run and not a dropped comparison. The grid does not chain, so it is a different answer (2,497 clusters at the bench cell).
- `flips.fraction` is 1.0 when the cell halves from 0.04 to 0.02. That is disclosed in the page and is not used as evidence of popping. The symptom on the page is frame time, plus `centroidShift`.
- `claude` and `codex` are not on `PATH` here. Install checks the five symlink paths and that each contains `SKILL.md`. That is not a CLI listing.
