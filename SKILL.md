---
name: explain-anything
description: >
  Turn a codebase, a bugfix, a feature, or a description of what changed into
  an explanation a stranger can follow: what it is, the problem, the cause
  with evidence, the fix, measured before and after, and what is still weak.
  Use when the user asks to explain code, a change, a bug, a design, a
  postmortem, or "what I did", or wants an explainer, walkthrough, or
  interactive diagram of how something works. Do not use to implement the
  change, review a pull request for defects, write marketing copy, chat, or
  answer a one-line question.
license: MIT
---

# Explain anything

Write the explanation. Do not start by summarizing this file.

The spine is in [references/story-spine.md](references/story-spine.md). The steps are in [references/workflow.md](references/workflow.md). Load those two first. Load the other files only when that step says so.

## Order of work

1. **Intake.** Decide whether you were given a codebase, a description, or both. If there is a repo, read `git log`, `git diff`, tests, benchmarks, the hot path, and the config before you form a cause. Ask at most three questions, and only if the answer would change the page. Otherwise write the assumptions down.
2. **Ledger.** For each beat, a claim and where it came from: file:line, command output, or a sentence the user wrote. Anything else is `[unverified]` and stays in the draft and in the delivery note. Rules: [references/evidence-rules.md](references/evidence-rules.md).
3. **Format.** Default is the React page in `ui/`. Swap `ui/src/content/page.tsx` for the title, sections, and figures. Keep the shell, the liquid-glass components, and the motion. Also write a GitHub-flavored markdown file with the same claims. Markdown only, with no page, when nothing is gained by dragging, scrubbing, or toggling. Say why.
4. **Visuals.** Use [references/interactive-patterns.md](references/interactive-patterns.md). "No visual" is a valid answer. Interactive only when touching it teaches something the paragraph does not.
5. **Draft.** Read [references/voice/patterns.md](references/voice/patterns.md), [references/voice/samples/judson-about.md](references/voice/samples/judson-about.md) when the work is his, and at least five other samples near the topic. First person when it is his work. Lead with the payoff. Layout and motion: [references/design.md](references/design.md). The page uses `liquid-glass-react` and Framer Motion. Do not invent a second visual system.
6. **Humanize.** Follow [references/humanizer/technical.md](references/humanizer/technical.md). The vendored skill at [references/humanizer/SKILL.md](references/humanizer/SKILL.md) is the pattern list. The technical file wins when they disagree. Then run `python3 scripts/slop-lint.py` on the prose. Fix what it flags. Do not let either pass change code, identifiers, or numbers.
7. **Verify.** Re-run the benchmark. Check each ledger row against the code. Build the HTML and run `node scripts/smoke-test.mjs` if there is a page. Look at the screenshots.
8. **Deliver.** Paths, one paragraph, the `[unverified]` list, and how to open the page.

## Voice

His about page is the sample for his own work. Match the rhythm: a specific count, the messy middle, a short sentence after a long one, stop on what is true now. Do not paste the farm, the forge, or the Ironman into an unrelated explainer.

## Do not

- Invent a number, a file, a commit, a benchmark, or a quote.
- Smooth an `[unverified]` into a clean sentence.
- Add an interactive that only decorates.
- Treat the six beats as a quota. Small topics can collapse. Big ones can add a section.
