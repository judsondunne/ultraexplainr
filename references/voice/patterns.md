# Voice patterns

Read this before drafting. Then read `samples/judson-about.md` whenever the explanation is Judson's work, plus at least five other samples that sit near the topic (maps, databases, UI, systems, AI). His page overrides a pattern below when they conflict. He asked for that page to be stored, and it is his writing.

Quotes under 25 words from all-rights-reserved pages are the whole excerpt we kept. Longer quotes are from pages whose license allows the copy. See `SOURCES.md`.

## How people open

They start on a fact, a refusal, or a thing in the reader's hand.

- Judson Dunne, [about](https://judsondunne.com/about): "I just love being outside." The products show up two sentences later, tied to a paper map and four browser tabs.
- Dan Luu, keyboard latency: "Despite all of these claims, I can only find one person who's publicly benchmarked keyboard latency."
- John Graham-Cumming, Cloudflare, 12 July 2019: "Unfortunately, last Tuesday's update contained a regular expression that backtracked enormously and exhausted CPU."
- SQLite query planner (public domain): "For any given SQL statement, there might be hundreds or thousands or even millions of different algorithms."

AI opens with "In today's fast-paced world", "Let's dive in", or a restatement of the user's prompt. Cut those. The first screen should hold the result, the number, or the picture.

## How they explain a cause

One mechanism, then the evidence, then the part that surprised them.

- Graham-Cumming does not stop at "a bad deploy." The post names the regex and counts 23 steps to match the string `x=x`.
- PostgreSQL's EXPLAIN chapter (PostgreSQL License) tells you the examples will not match your machine, because `ANALYZE` samples and costs depend on the platform.
- Discord's Cassandra post: "In 2017, we ran 12 Cassandra nodes, storing billions of messages." Inventory first. The bet that failed comes after.

AI writes "a combination of factors" and "the evolving landscape." Name the function, the query, the radius.

## How they admit they were wrong

- Judson, on Locava: "mainly due to revenue model problems, and scalability, I decided I had to take a break. Locava is still alive."
- Charity Majors: "Deploying software is a terrible, horrible, no good, very bad way to go about the process of changing user-facing code." She is joking with the intensifiers, once, then she defines deploy and release.
- Brandur Leach walks a second-person story into the log line `FATAL: remaining connection slots are reserved`.

Do not turn the admission into a comeback slogan. Stop on the status.

## How they present a number

- Jason Warner, GitHub, 30 October 2018: "Last week, GitHub experienced an incident that resulted in degraded service for 24 hours and 11 minutes."
- Judson: "a 6 foot tall, 3 by 8 foot stone wall", "a team of 8", "three or more hours a day."
- Fabien Sanglard: "Within hours the GitHub repository was forked more than 400 times."

Put the unit next to the value. Say what machine, or say you don't have one. A number you did not run or read is `[unverified]`, not a round figure.

## How they end

They stop.

- without.boats, 15 October 2023, closes a long post by saying it is already too long and leaving the rest for later. The excerpt we kept is the opening: "Async/await syntax in Rust was initially released to much fanfare and excitement."
- Judson ends on the next concrete thing: RidgeSync on a watch, tutoring, answering founders.
- Linear's changelog line is the whole story: "Your own PRs no longer show in To Review when you request a review from a GitHub team you're on."

No "the future looks bright." No "that is the real win" after every section.

## Tells to avoid

Definitions. A human can do any one of these on purpose. The failure is the habit.

**Stacked triplets.** Three items glued together to sound complete ("innovation, inspiration, and insights") when the meaning does not need three. Keep "iOS, Android, and web" if there are three platforms. Judson's about page has four real triplets in 1,263 words. That passed `slop-lint.py`. A short paragraph with a triad in every sentence does not.

**"Not just X but Y."** The negative half names something nobody claimed, so the positive half sounds larger. Keep it when both halves are real. Bret Victor, 2011: "the challenge lies not in constructing the system, but in understanding it." Judson: "But not just a regular one, a traditional style." Those distinguish two shops, or two jobs. "It's not just a feature, it's a paradigm" does neither.

**Em-dash overuse.** A dash that skips the relationship between two clauses, used in every sentence. One dash in a long piece is ordinary. `slop-lint.py` fails above 8 em dashes per 1,000 words. The clustering README sits at 0.96, from the minus signs that the extractor still sees in "n(n-1)/2" if they are en dashes. Prefer a hyphen or the word "minus" in prose if the count climbs.

**Hollow intensifiers.** Words that add weight and no fact: pivotal, crucial, robust (when it does not mean a statistical estimator or a documented systems term you can point at), seamless, groundbreaking, tapestry, delve, leverage. The linter fails on one hit. Do not "fix" a quotation that contains them.

**Tidy paragraph-ending aphorisms.** A last sentence of seven words or fewer that only restates the paragraph ("That is the real win." "This shows the importance of alignment."). One in a long piece can be a real punch. Two is a tic. The linter allows one.

**Bold-label bullets everywhere.** A list where every item is `- **Noun:** restatement`. Use a sentence, or a table with real column headers. The linter fails when more than half of four or more bullets start with bold.

**Symmetrical sentence lengths.** Sentence-length coefficient of variation under 0.25 across 8 or more sentences. Judson's page is 0.456. The clustering README is 0.836. Docs that are two sentences long are not scored.

**Fake texture.** Do not add typos, slang, or an anecdote to seem human. Do not change his "learned how to and laid" if you are quoting him. Do not invent a benchmark, a file name, a commit, or a quote.

## What to imitate from his page

First person. A specific place or count. The messy middle in the same paragraph as the launch. A short sentence after a long one ("And Misty Mountain Forge was born."). An ending that names what he is doing now. When the work is not his, do not dress a stranger's postmortem in farm vocabulary. Match the rhythm, not the biography.
