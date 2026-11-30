# Humanizer comparison

Read on 30 November 2026. Stars were not the reason for the pick. Files were read in full for humanizer and stop-slop, and through the preservation rules and pattern index for sloptrim.

| Repo | License | What it catches | Shape | Fit for a technical explainer |
| --- | --- | --- | --- | --- |
| [blader/humanizer](https://github.com/blader/humanizer) | MIT, copyright Siqi Chen. SKILL.md frontmatter says 4.0.0 | 26 patterns, strongest first. Not-X-but-Y, one-line closers, staged openers, triads, dashes, inflated words, bold labels, chatbot residue. Explicitly refuses to drop facts, names, numbers | One SKILL.md. File mode leaves code, frontmatter, and links alone | Best base. The dangerous line is "where the text is generic, add a specific detail you know to be true." That invents evidence. `technical.md` forbids it |
| [seyedehsanhadi/sloptrim](https://github.com/seyedehsanhadi/sloptrim) | Apache-2.0 | 71 patterns, 62 machine-checked. Fact preservation is stricter than humanizer: no moved numbers, no dropped last hedge, word count cap | A detector (`scripts/detect.py`), hooks, and a skill. README says long human READMEs score high, including 18 of 102 pre-2022 READMEs over 40 | Best detector, wrong thing to vendor whole. Its factual mode is the idea we kept, rewritten in our own words. We did not copy its pattern file |
| [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | MIT, copyright Hardik Pandya | Filler, binary contrasts, false agency. Also: kill every adverb, every passive, every em dash | Short SKILL.md plus `references/phrases.md`, `structures.md`, `examples.md` | Too blunt for code explanation. Passive voice is how you talk about a planner or a runtime |

Pick: vendor humanizer unchanged, under its MIT license, and add `references/humanizer/technical.md`.

Wikipedia's "Signs of AI writing" is CC BY-SA 4.0. A short extract is in `references/humanizer/wikipedia-signs.md` and stays share-alike. The rest of the repo does not.
