# Technical adaptation

The pattern list is the vendored file `SKILL.md` in this directory (blader/humanizer, MIT, copyright Siqi Chen). Read it for the tells. Follow this file when the two disagree. This file is original and stays under the repo's MIT license. It does not copy Wikipedia's wording. A short CC BY-SA extract of the Wikipedia guide is in `wikipedia-signs.md`.

## Never change

- Code blocks, inline code, identifiers, paths, flags, and API names.
- Numbers, units, dates, commit hashes, and file:line citations.
- Quotations, including Judson's "learned how to and laid" and anyone else's typos.
- A contrast whose two halves are both real. See `references/voice/patterns.md`.

## Do not invent texture

The vendored skill says: where the text is generic, add a specific detail you know to be true. For this skill that step is forbidden. If you do not have the detail in the ledger, write a plainer sentence or mark `[unverified]`. Do not add an anecdote, a joke, a typo, or a bit of slang to "sound human."

## Factual mode

Explainers are conservative. Remove the tells. Do not add first-person color to a document that is not the user's work. When it is his work, first person is already required by the spine, and the about-page sample sets the rhythm.

Do not apply the absolute bans from stop-slop (no adverbs, no passive voice, no em dash anywhere). Those rules wreck technical prose. Passive voice stays when the actor is the compiler, the planner, or the runtime.

## After the pass

Run `python3 scripts/slop-lint.py` on the prose file. Fix every failure. Run it again. The linter does not edit. You edit.

## What "robust" and "landscape" mean here

Fail them when they are decoration. Keep "robust" only if the source uses it as a defined term (a robust estimator, a robust control) and the ledger says so. Keep "landscape" for ground. Keep "key" for a map key or a primary key.
