# Contributing

## A voice sample

Add `references/voice/samples/<slug>.md` and a row in `SOURCES.md`.

The header needs author, title, URL, date, and license. Copy a passage verbatim only when the license allows redistribution: CC-BY, CC-BY-SA, MIT, Apache, BSD, ISC, public domain, a government work, or your own writing. If the license is missing or unclear, keep one excerpt under 25 words.

Then 3 to 6 bullets on why it sounds human: the opening, the numbers, a place it admits confusion, sentence length. Quote the sample. Do not invent a sentence the page did not contain.

Run `python3 scripts/slop-lint.py` on the new file. A human sample should pass. If it fails, the threshold is wrong or the excerpt is not prose. Say which, in the pull request.

## Code

`examples/map-clustering/cluster.mjs` is imported by the bench and the page. Change it in one place. Re-run `node examples/map-clustering/bench.mjs` and paste the new numbers into the prose. Do not leave the old table behind.

`scripts/slop-lint.py` ignores fenced code. Do not teach it to rewrite.
