# Workflow

## 1. Intake

Name what you were given.

- **Codebase.** Run `git log --oneline -30`, `git diff`, and the test or bench command the repo already has. Read the hot path and the config. Do not explain a function you have not opened.
- **Description only.** Treat every cause the user did not state as `[unverified]` until you can check it. You can still explain the mechanism they did state.
- **Both.** The code wins when they disagree. Say so in the ledger.

Ask at most three questions. A question has to change the page: who the reader is, which change is the subject, or which number they will stand behind. If you can assume, assume, and list the assumption at the top.

## 2. Ledger

A short table. One row per claim you intend to print.

| Claim | Source | How verified |
| --- | --- | --- |
| … | `path:line` or command or "user said …" | read the file, ran the command, or quoted them |

If you cannot fill the third column, the sentence in the draft keeps the marker `[unverified]`.

## 3. Format

| Situation | Output |
| --- | --- |
| Something to drag, scrub, or compare | `explainer.html` plus `README.md` with a static SVG or PNG |
| A concept, a small bug, a prompt change | Markdown only. Say "markdown only" and why |
| The user asked for one of them | That one |

HTML starts from [templates/explainer.html](../templates/explainer.html). Markdown starts from [templates/explainer.md](../templates/explainer.md). `scripts/new-explainer.sh` copies both into a new folder.

## 4. Visuals

Walk [interactive-patterns.md](interactive-patterns.md) once per beat. Write down the choice, including "no visual."

## 5. Draft

Order: payoff, then the spine in [story-spine.md](story-spine.md).

Before the first sentence, read:

- [voice/patterns.md](voice/patterns.md)
- [voice/samples/judson-about.md](voice/samples/judson-about.md) if the work is Judson's
- five samples tagged near the topic, from `SOURCES.md`

## 6. Humanize

[humanizer/technical.md](humanizer/technical.md), then:

```bash
python3 scripts/slop-lint.py path/to/README.md
```

Fix the prose. Run it again. A non-zero exit blocks delivery.

## 7. Verify

Re-run the bench. Diff the numbers in the prose against the JSON or the command output. For HTML:

```bash
node scripts/smoke-test.mjs examples/your-topic/explainer.html
```

Open the screenshots the script writes. If a control does not move, the page is not done.

## 8. Deliver

- Paths.
- One paragraph a stranger could repeat.
- Every `[unverified]` still in the draft.
- The command or URL to view it.
