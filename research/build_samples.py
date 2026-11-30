#!/usr/bin/env python3
"""Build voice samples from files already fetched into research/raw.

Verbatim slices are copied out of those files. Short excerpts are cut to
under 25 words. Nothing in this script invents a sentence.
"""

from __future__ import annotations

import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "research" / "raw"
OUT = ROOT / "references" / "voice" / "samples"

def load_text(name: str) -> str:
    data = (RAW / name).read_text(errors="replace")
    if name.endswith(".md"):
        data = re.sub(r"```.*?```", " ", data, flags=re.S)
        data = re.sub(r"`[^`]+`", " ", data)
        data = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", data)
        data = re.sub(r"[#>*_]+", " ", data)
        data = re.sub(r"\s+", " ", data)
        return data
    data = data.replace("&lt;", "\u2039").replace("&gt;", "\u203a")
    data = re.sub(r"(?is)<script.*?>.*?</script>", " ", data)
    data = re.sub(r"(?is)<style.*?>.*?</style>", " ", data)
    data = re.sub(r"(?i)</p>", "\n", data)
    data = re.sub(r"(?is)<[^>]+>", " ", data)
    data = html.unescape(data)
    data = data.replace("\u2039", "<").replace("\u203a", ">")
    data = data.replace("\u00a0", " ")
    data = re.sub(r"\s+", " ", data)
    return data


def fold(s: str) -> str:
    return (
        s.replace("\u2019", "'")
        .replace("\u2018", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
        .lower()
    )


def grab(name: str, start: str, sentences: int) -> str:
    text = load_text(name)
    i = fold(text).find(fold(start))
    if i < 0:
        raise SystemExit(f"anchor not found in {name}: {start!r}")
    chunk = text[i:]
    parts = re.findall(r".+?[.?!](?=\s|$)", chunk)
    if len(parts) < sentences:
        raise SystemExit(f"only {len(parts)} sentences in {name} from {start!r}")
    out = " ".join(p.strip() for p in parts[:sentences])
    out = re.sub(r"\s+", " ", out).strip()
    return out


def words(s: str) -> int:
    return len(re.findall(r"[A-Za-z0-9']+", s))


def write_sample(slug: str, meta: dict, body: str, notes: list[str]) -> None:
    verbatim = meta["verbatim"]
    if not verbatim and words(body) > 24:
        raise SystemExit(f"{slug} excerpt is {words(body)} words")
    lines = [
        f"# {meta['author']} — {meta['title']}",
        "",
        f"- Author: {meta['author']}",
        f"- Title: {meta['title']}",
        f"- URL: {meta['url']}",
        f"- Date: {meta['date']}",
        f"- License: {meta['license']}",
        f"- Stored: {'verbatim excerpt' if verbatim else 'short excerpt (under 25 words)'}",
        f"- Topics: {', '.join(meta['topics'])}",
        "",
        "## Text",
        "",
        body,
        "",
        "## Why it sounds human",
        "",
    ]
    for note in notes:
        lines.append(f"- {note}")
    lines.append("")
    (OUT / f"{slug}.md").write_text("\n".join(lines))


SAMPLES = []


def add(**kwargs):
    SAMPLES.append(kwargs)


# --- verbatim, license checked on the fetched page or repo ---

add(
    slug="sqlite-query-planner",
    author="D. Richard Hipp and the SQLite authors",
    title="Query Planning",
    url="https://www.sqlite.org/queryplanner.html",
    date="page fetched 2026-11-30; document is undated on the page",
    license="Public domain. sqlite.org/copyright.html says the code and documentation are dedicated to the public domain.",
    verbatim=True,
    topics=["databases"],
    source="sqlite-queryplanner.html",
    start="For any given SQL statement, there might be hundreds",
    sentences=4,
    notes=[
        "Opens on the size of the search space, not on a greeting.",
        "The phrase 'an AI' for a 1970s-style planner is a dated word choice, left in.",
        "It admits the planner is usually good and sometimes not, in the next sentence of the same page.",
        "Sentence lengths swing: a long inventory, then a short judgment.",
    ],
)
add(
    slug="sqlite-architecture",
    author="D. Richard Hipp and the SQLite authors",
    title="Architecture of SQLite",
    url="https://www.sqlite.org/arch.html",
    date="page fetched 2026-11-30",
    license="Public domain, same dedication as the rest of the SQLite documentation.",
    verbatim=True,
    topics=["databases", "systems"],
    source="sqlite-arch.html",
    start="SQLite works by compiling SQL text into bytecode",
    sentences=2,
    notes=[
        "One sentence does the whole job: compile, then run.",
        "Names the file (vdbe.c) on the same page, which is how this docs set keeps talking.",
        "No analogy, no 'in other words' restatement in the opening.",
    ],
)
add(
    slug="sqlite-when-to-use",
    author="D. Richard Hipp and the SQLite authors",
    title="Appropriate Uses For SQLite",
    url="https://www.sqlite.org/whentouse.html",
    date="page fetched 2026-11-30",
    license="Public domain, same dedication as the rest of the SQLite documentation.",
    verbatim=True,
    topics=["databases"],
    source="sqlite-whentouse.html",
    start="SQLite is not directly comparable to client/server SQL database engines",
    sentences=2,
    notes=[
        "Starts by refusing the comparison the reader is about to make.",
        "The next move on the page is a checklist, not a slogan.",
        "Tone is flat on purpose. Flat is not the same as generated.",
    ],
)
add(
    slug="sqlite-optimizer",
    author="D. Richard Hipp and the SQLite authors",
    title="The SQLite Query Optimizer Overview",
    url="https://www.sqlite.org/optoverview.html",
    date="page fetched 2026-11-30",
    license="Public domain, same dedication as the rest of the SQLite documentation.",
    verbatim=True,
    topics=["databases"],
    source="sqlite-opt.html",
    start="Given a single SQL statement, there might be dozens",
    sentences=2,
    notes=[
        "Repeats the 'dozens, hundreds, or even thousands' shape from the other planner page. A person reuses their own phrasing.",
        "The goal is named in mechanical terms: disk I/O and CPU, not 'performance'.",
    ],
)
add(
    slug="postgres-indexes",
    author="The PostgreSQL Global Development Group",
    title="Introduction to indexes",
    url="https://www.postgresql.org/docs/current/indexes-intro.html",
    date="PostgreSQL 19 docs, page fetched 2026-11-30",
    license="PostgreSQL License. postgresql.org/about/licence/ grants permission to copy the software and its documentation if the copyright notice and license paragraphs are kept. See NOTICE.md.",
    verbatim=True,
    topics=["databases"],
    source="pg-indexes.html",
    start="With no advance preparation, the system would have to scan",
    sentences=2,
    notes=[
        "Explains the cost with a specific table name (test1) instead of 'the data'.",
        "The book-index analogy shows up after the concrete failure, not before it.",
        "Parenthetical '(perhaps zero or one)' is a person hedging with a real range.",
    ],
)
add(
    slug="postgres-explain",
    author="The PostgreSQL Global Development Group",
    title="Using EXPLAIN",
    url="https://www.postgresql.org/docs/current/using-explain.html",
    date="PostgreSQL 19 docs, page fetched 2026-11-30",
    license="PostgreSQL License, same terms as the indexes chapter.",
    verbatim=True,
    topics=["databases"],
    source="postgres-explain.html",
    start="Examples in this section are drawn from the regression test database",
    sentences=2,
    notes=[
        "Tells you the examples will not match your machine, and why (VACUUM ANALYZE, v18 sources).",
        "That is the opposite of a polished single number.",
        "Then it says which output format a human should read.",
    ],
)
add(
    slug="postgres-mvcc",
    author="The PostgreSQL Global Development Group",
    title="Introduction to MVCC",
    url="https://www.postgresql.org/docs/current/mvcc-intro.html",
    date="PostgreSQL 19 docs, page fetched 2026-11-30",
    license="PostgreSQL License, same terms as the indexes chapter.",
    verbatim=True,
    topics=["databases"],
    source="pg-mvcc.html",
    start="This means that each SQL statement sees a snapshot",
    sentences=2,
    notes=[
        "Defines the mechanism by what a statement is allowed to see.",
        "The second sentence names the failure it prevents: inconsistent data from concurrent updates.",
        "Later on the same page it states the trade in one line: reading never blocks writing.",
    ],
)
add(
    slug="rust-ownership",
    author="The Rust Project Developers",
    title="What Is Ownership?",
    url="https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html",
    date="The Rust Programming Language, page fetched 2026-11-30",
    license="MIT. The book repository LICENSE-MIT is copyright 2010 The Rust Project Developers. Fetched from raw.githubusercontent.com/rust-lang/book/main/LICENSE-MIT.",
    verbatim=True,
    topics=["systems"],
    source="rust-ownership.html",
    start="Ownership is a set of rules that govern how a Rust program manages memory",
    sentences=4,
    notes=[
        "Three-way contrast (garbage collection, manual free, ownership) because there are three real options, not because three sounds complete.",
        "Short sentence after the setup: 'None of the features of ownership will slow down your program while it's running.'",
        "Second person shows up only once the rule has a consequence.",
    ],
)
add(
    slug="rust-result",
    author="The Rust Project Developers",
    title="Recoverable Errors with Result",
    url="https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html",
    date="The Rust Programming Language, page fetched 2026-11-30",
    license="MIT, same book license as the ownership chapter.",
    verbatim=True,
    topics=["systems"],
    source="rust-errors.html",
    start="Most errors aren't serious enough to require the program to stop entirely",
    sentences=2,
    notes=[
        "Opens by shrinking the problem: most errors are not fatal.",
        "The example is a file that is not there, and the response is to create it. Specific, boring, useful.",
        "Contractions stay in ('aren't', 'it's').",
    ],
)
add(
    slug="k8s-overview",
    author="The Kubernetes Authors",
    title="Overview",
    url="https://kubernetes.io/docs/concepts/overview/",
    date="page fetched 2026-11-30",
    license="CC BY 4.0. The kubernetes/website LICENSE file is Creative Commons Attribution 4.0 International.",
    verbatim=True,
    topics=["systems"],
    source="k8s-overview.html",
    start="Kubernetes is a portable, extensible, open source platform",
    sentences=2,
    notes=[
        "This one is the flat end of the corpus. It is still a person writing docs: two concrete claims, then a name etymology later on the page.",
        "Useful as a negative example inside the set. Clear is not the same as alive. The skill should not imitate only this register.",
    ],
)
add(
    slug="k8s-pods",
    author="The Kubernetes Authors",
    title="Pods",
    url="https://kubernetes.io/docs/concepts/workloads/pods/",
    date="page fetched 2026-11-30",
    license="CC BY 4.0, same kubernetes/website license.",
    verbatim=True,
    topics=["systems"],
    source="k8s-pods.html",
    start="Pods are the smallest deployable units of computing",
    sentences=2,
    notes=[
        "The parenthetical 'as in a pod of whales or pea pod' is an unnecessary, human aside.",
        "Then it gets precise: shared storage, shared network, co-scheduled.",
        "The joke and the spec sit in the same paragraph.",
    ],
)
add(
    slug="distill-feature-viz",
    author="Chris Olah, Alexander Mordvintsev, and Ludwig Schubert",
    title="Feature Visualization",
    url="https://distill.pub/2017/feature-visualization/",
    date="2017-11-07 on the article; page fetched 2026-11-30",
    license="CC BY 4.0 for diagrams and text, unless noted otherwise. The article footer says so. Figures reused from other sources are excluded here.",
    verbatim=True,
    topics=["ai"],
    source="distill-feature.html",
    start="There is a growing sense that neural networks need to be interpretable",
    sentences=3,
    notes=[
        "Names the discomfort first ('need to be interpretable') before the method.",
        "Splits the field into two threads only after saying the field exists. The split is a map, not a triad.",
        "Distill's habit is to put the figure in the first screen. The prose assumes you can already see the network.",
    ],
)
add(
    slug="distill-rnns",
    author="Chris Olah",
    title="Attention and Augmented Recurrent Neural Networks",
    url="https://distill.pub/2016/augmented-rnns/",
    date="2016; page fetched 2026-11-30",
    license="CC BY 2.0 for diagrams and text, unless noted otherwise, per the article footer.",
    verbatim=True,
    topics=["ai"],
    source="distill-attn.html",
    start="They can be used to boil a sequence down into a high-level understanding",
    sentences=2,
    notes=[
        "'Boil a sequence down' is a kitchen verb in a paper.",
        "The limitation arrives immediately: the basic design struggles with long sequences.",
        "That order, capability then the crack, is how these essays earn the next diagram.",
    ],
)
add(
    slug="http2-explained",
    author="Daniel Stenberg",
    title="http2 explained, background",
    url="https://http2-explained.haxx.se/en/part1",
    date="started as a talk in April 2014; page fetched 2026-11-30",
    license="CC BY 4.0. The project README at github.com/bagder/http2-explained states the document is under Creative Commons Attribution 4.0.",
    verbatim=True,
    topics=["networking"],
    source="http2.html",
    start="This document describes http2 from a technical and protocol level",
    sentences=3,
    notes=[
        "Tells you the origin (a Stockholm talk) in the second sentence.",
        "The third sentence we kept is the error policy: mistakes are his, send corrections.",
        "No abstract, no 'this paper contributes'.",
    ],
)
add(
    slug="mdn-canvas",
    author="MDN contributors",
    title="Canvas tutorial",
    url="https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial",
    date="page fetched 2026-11-30",
    license="CC BY-SA 2.5 or any later version. developer.mozilla.org writing-guidelines page on attribution says MDN content is available under those terms.",
    verbatim=True,
    topics=["frontend"],
    source="mdn-canvas.html",
    start="<canvas> is an HTML element which can be used to draw graphics via scripting",
    sentences=2,
    notes=[
        "Defines the object by what you do with it.",
        "The history sentence (WebKit, Apple, Dashboard) is a specific origin, not a 'landscape'.",
        "Plain teaching voice. Fine for a reference beat, dull if the whole explainer sounds like this.",
    ],
)
add(
    slug="wikipedia-signs",
    author="Wikipedia contributors",
    title="Signs of AI writing",
    url="https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing",
    date="page fetched 2026-11-30",
    license="CC BY-SA 4.0. Wikipedia text is licensed CC BY-SA 4.0. This file is a derivative excerpt and stays under CC BY-SA 4.0. Changes: whitespace normalized, footnote marker removed.",
    verbatim=True,
    topics=["ai"],
    source="wiki-ai.html",
    start="This is a list of writing and formatting conventions typical of AI chatbots",
    sentences=3,
    notes=[
        "The page warns that the list is descriptive, not a set of rules, and that human writing contains the same tics.",
        "That caution is why the skill's humanizer may not 'fix' a single tell in isolation.",
        "Voice is committee prose. Use it as a catalog, not as a model for the explainer.",
    ],
)
add(
    slug="supercluster-readme",
    author="Vladimir Agafonkin and Mapbox",
    title="supercluster README",
    url="https://github.com/mapbox/supercluster",
    date="README fetched 2026-11-30",
    license="ISC. Copyright (c) 2024 Mapbox. The LICENSE file permits use, copy, and distribution with the copyright and permission notice kept.",
    verbatim=True,
    topics=["maps"],
    source="supercluster-readme.md",
    start="A very fast JavaScript library for geospatial point clustering",
    sentences=1,
    notes=[
        "The whole pitch is one line, then a code block. The demo gif does the rest.",
        "It points at a blog post for the 'how' instead of restating it.",
        "This is the README shape the skill's markdown fallback should be able to beat on substance, not on adjectives.",
    ],
)
add(
    slug="rbush-readme",
    author="Vladimir Agafonkin",
    title="rbush README",
    url="https://github.com/mourner/rbush",
    date="README fetched 2026-11-30",
    license="MIT. Copyright (c) 2016 Vladimir Agafonkin. LICENSE file fetched with the README.",
    verbatim=True,
    topics=["maps"],
    source="rbush-readme.md",
    start="RBush is a high-performance JavaScript library for 2D spatial indexing",
    sentences=2,
    notes=[
        "Names the structure (R-tree) and the operation (bulk insertion) in the second sentence.",
        "The query example is in the reader's words: 'all items within this bounding box'.",
    ],
)
add(
    slug="ripgrep-guide",
    author="Andrew Gallant",
    title="ripgrep guide",
    url="https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md",
    date="GUIDE.md fetched 2026-11-30",
    license="MIT. ripgrep's LICENSE-MIT was fetched from the same repository as GUIDE.md.",
    verbatim=True,
    topics=["systems"],
    source="ripgrep-guide.md",
    start="ripgrep is a command line tool that searches your files for patterns",
    sentences=3,
    notes=[
        "Three short sentences, each adding a rule of the printer: match, print, skip.",
        "Then it refuses to keep abstracting and says the way to see it is an example.",
        "The rhythm is even. Even can be human when the content is a specification.",
    ],
)
add(
    slug="scrollama-readme",
    author="Russell Goldenberg",
    title="scrollama README",
    url="https://github.com/russellsamora/scrollama",
    date="README fetched 2026-11-30",
    license="MIT. Copyright (c) 2017 Russell Goldenberg, LICENSE file fetched.",
    verbatim=True,
    topics=["frontend"],
    source="scrollama-readme.md",
    start="Scrollama is a modern & lightweight JavaScript library for scrollytelling",
    sentences=1,
    notes=[
        "One sentence names the job and the mechanism (IntersectionObserver instead of scroll events).",
        "The interesting design fact is the choice of API, not an adjective.",
    ],
)
add(
    slug="simplify-page",
    author="Vladimir Agafonkin",
    title="Simplify.js",
    url="https://mourner.github.io/simplify-js/",
    date="page fetched 2026-11-30",
    license="The page states the library license is BSD. The descriptive prose is stored as a short excerpt because the page does not separately license the sentences.",
    verbatim=False,
    topics=["maps", "frontend"],
    source="mourner-blog.html",
    start="Polyline simplification dramatically reduces the number of points",
    sentences=1,
    notes=[
        "Gives the reason in the same breath as the definition: fewer points, same shape.",
        "The next clause on the page is a concrete case, a 70k-point line chart.",
    ],
)

# --- short excerpts: license missing, unclear, or all-rights-reserved ---

SHORT = []


def short(**kwargs):
    kwargs["verbatim"] = False
    SHORT.append(kwargs)


short(
    slug="cloudflare-outage",
    author="John Graham-Cumming",
    title="Details of the Cloudflare outage on July 2, 2019",
    url="https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/",
    date="2019-07-12",
    license="No open license on the page. Treated as all rights reserved. Short excerpt only.",
    topics=["networking", "systems"],
    source="cloudflare.html",
    start="Unfortunately, last Tuesday's update contained a regular expression",
    sentences=1,
    notes=[
        "The cause is one regex, named later with the pattern itself. He does not stop at 'a bad deploy'.",
        "Earlier he quotes his own 2010 mail, including the awkwardness of having been the customer.",
        "Shame is stated in plain verbs: 'We're ashamed it happened.'",
        "Numbers are times of day (13:42, 14:02, 14:07) and a step count (23 steps to match x=x).",
    ],
)
short(
    slug="danluu-keyboard",
    author="Dan Luu",
    title="Keyboard latency",
    url="https://danluu.com/keyboard-latency/",
    date="page fetched 2026-11-30; the article is undated in the fetch",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems", "ui"],
    source="danluu.html",
    start="Despite all of these claims, I can only find one person",
    sentences=1,
    notes=[
        "Opens by quoting ad copy, then refusing it.",
        "The refusal is a count: one public benchmark, two keyboards.",
        "Belief is labeled as belief: 'my belief is that if someone makes performance claims without benchmarks...'",
    ],
)
short(
    slug="danluu-input-lag",
    author="Dan Luu",
    title="Computer latency: 1977-2017",
    url="https://danluu.com/input-lag/",
    date="page fetched 2026-11-30",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems", "ui"],
    source="luu-latency.html",
    start="As a rule, I don't trust this kind of feeling",
    sentences=1,
    notes=[
        "He states the feeling, then says he does not trust feelings, then describes the camera.",
        "The table that follows is the argument. The prose just points at it.",
    ],
)
short(
    slug="brandur-postgres",
    author="Brandur Leach",
    title="How to Manage Connections Efficiently in Postgres, or Any Database",
    url="https://brandur.org/postgres-connections",
    date="2018-10-15",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["databases"],
    source="brandur.html",
    start="You dig into the cause and see that your application is failing",
    sentences=1,
    notes=[
        "The post is a story with a fake product that still hits a real error string: FATAL remaining connection slots.",
        "Second person, present tense, and then a log line. That mix is the voice.",
        "He does not pretend the anecdote is a benchmark.",
    ],
)
short(
    slug="sanglard-doom3",
    author="Fabien Sanglard",
    title="Doom3 Source Code Review: Introduction",
    url="https://fabiensanglard.net/doom3/index.php",
    date="2012-06-08",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems"],
    source="sanglard.html",
    start="Within hours the GitHub repository was forked more than 400 times",
    sentences=1,
    notes=[
        "A number in the first screen, and it is a count of forks, not a speedup.",
        "He ranks this drop against id's earlier releases instead of calling it 'robust'.",
        "Typos stay ('This time is was the turn'). A humanizer must not 'fix' those in a quotation.",
    ],
)
short(
    slug="sanglard-quake",
    author="Fabien Sanglard",
    title="Quake World Source Code Review",
    url="https://fabiensanglard.net/quakeSource/index.php",
    date="page fetched 2026-11-30",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems", "networking"],
    source="sanglard-quake.html",
    start="I happily dove into Quake World source code",
    sentences=1,
    notes=[
        "'Happily dove' is a mood. Then the outline is four dull section names.",
        "The code walk names the function (WinMain) and the file (sys_win.c).",
    ],
)
short(
    slug="redblob-astar",
    author="Amit Patel",
    title="Introduction to the A* Algorithm",
    url="https://www.redblobgames.com/pathfinding/a-star/introduction.html",
    date="2014-05-26, updated through 2023; copyright notice on the page is © 2026 Red Blob Games",
    license="Copyright © 2026 Red Blob Games, no open license found. Short excerpt only.",
    topics=["maps", "ui"],
    source="redblob.html",
    start="The first thing to do when studying an algorithm is to understand the data",
    sentences=1,
    notes=[
        "The page opens with a toy you can drag, then this sentence.",
        "He asks 'what is the input?' before he asks 'why is it fast?'",
        "Interactive first, definition second. That order is the pattern catalog's rule.",
    ],
)
short(
    slug="bret-ladder",
    author="Bret Victor",
    title="Up and Down the Ladder of Abstraction",
    url="https://worrydream.com/LadderOfAbstraction/",
    date="2011-10",
    license="No open license found on the page. Short excerpt only.",
    topics=["ui"],
    source="bret.html",
    start="When designing at this boundary, the challenge lies not in constructing",
    sentences=1,
    notes=[
        "A real 'not X but Y', used because both halves are the point. The humanizer should keep this kind and cut the empty kind.",
        "The city-and-map paragraph just above it is an analogy that earns its place: walking, a map, or both.",
        "He quotes Hamming, with a citation, before he starts.",
    ],
)
short(
    slug="ciechanowski-watch",
    author="Bartosz Ciechanowski",
    title="Mechanical Watch",
    url="https://ciechanow.ski/mechanical-watch/",
    date="2022-05-04; page footer copyright © 2026 Bartosz Ciechanowski",
    license="Copyright © 2026 Bartosz Ciechanowski. No open license found. Short excerpt only.",
    topics=["ui"],
    source="ciechanowski.html",
    start="You can drag the device around to change your viewing angle",
    sentences=1,
    notes=[
        "The sentence is an instruction for a figure that is already on screen.",
        "He tells you not to memorize the jargon. That is a kindness, and it is specific.",
        "Long sentences elsewhere on the page, then a short one when he wants your hand on the slider.",
    ],
)
short(
    slug="fasterthanlime-terminal",
    author="Amos Wenger",
    title="A terminal case of Linux",
    url="https://fasterthanli.me/articles/a-terminal-case-of-linux",
    date="2021-09-24",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems"],
    source="fasterthanlime.html",
    start="You want to look at a JSON file in your terminal",
    sentences=1,
    notes=[
        "Starts in the middle of a chore, not with a definition of a terminal.",
        "A stuffed-animal interlocutor interrupts. Odd, and obviously a person.",
        "Later the page is strace output. The joke stops when the evidence starts.",
    ],
)
short(
    slug="discord-cassandra",
    author="Bo Ingram",
    title="How Discord Stores Trillions of Messages",
    url="https://discord.com/blog/how-discord-stores-trillions-of-messages",
    date="page fetched 2026-11-30; the post refers to a 2017 article and 'almost six years later'",
    license="No open license found. Discord blog. Short excerpt only.",
    topics=["databases"],
    source="discord.html",
    start="In 2017, we ran 12 Cassandra nodes, storing billions of messages",
    sentences=1,
    notes=[
        "Two numbers in one sentence, and they are inventory, not a moral.",
        "The post admits the earlier bet (Cassandra, low maintenance) did not hold.",
        "Schema talk uses their real names: Snowflake, channel, bucket.",
    ],
)
short(
    slug="fly-consul",
    author="Thomas Ptacek",
    title="A Foolish Consistency: Consul at Fly.io",
    url="https://fly.io/blog/a-foolish-consistency/",
    date="2022-03-29",
    license="Copyright © Fly.io on the site. No open license on the post. Short excerpt only.",
    topics=["systems", "networking"],
    source="fly.md",
    start="Dig if you will the picture",
    sentences=1,
    notes=[
        "A Prince reference as the scene-setting, then a fake app (sandwich-bracket) used to explain a real topology.",
        "The joke is doing work: it gives the nodes somewhere to live.",
        "He will drop the bit when the failure mode needs a straight sentence. The skill should do the same.",
    ],
)
short(
    slug="simon-embeddings",
    author="Simon Willison",
    title="Embeddings: What they are and why they matter",
    url="https://simonwillison.net/2023/Oct/23/embeddings/",
    date="2023-10-23",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["ai"],
    source="simon.html",
    start="Embeddings are a really neat trick that often come wrapped",
    sentences=1,
    notes=[
        "'Neat trick' plus 'intimidating jargon' is a stance. He is on the reader's side of the jargon.",
        "The article then shows a tool he actually runs, not a survey.",
        "Contractions, and a list of sections that reads like a table of contents he would say out loud.",
    ],
)
short(
    slug="boats-async",
    author="Without boats (Saoirse)",
    title="Why async Rust?",
    url="https://without.boats/blog/why-async-rust/",
    date="2023-10-15",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems"],
    source="boats.html",
    start="Async/await syntax in Rust was initially released to much fanfare",
    sentences=1,
    notes=[
        "Opens with the reception, then quotes other people, then says the reception changed.",
        "The close of the post admits the essay is already too long and stops.",
        "Stopping because you are done, not because you found a moral, is the ending pattern.",
    ],
)
short(
    slug="joel-rewrite",
    author="Joel Spolsky",
    title="Things You Should Never Do, Part I",
    url="https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/",
    date="2000-04-06",
    license="No open license found on the fetched page. Short excerpt only.",
    topics=["systems"],
    source="joel.html",
    start="They decided to rewrite the code from scratch",
    sentences=1,
    notes=[
        "The sentence is the whole claim. Netscape is named in the sentence before it.",
        "He stacks real examples (Borland, Microsoft Pyramid) instead of a principle.",
        "Written in 2000. Useful as a pre-LLM voice check for the linter.",
    ],
)
short(
    slug="charity-deploys",
    author="Charity Majors",
    title="Deploys are the wrong way to change user experience",
    url="https://charity.wtf/2019/10/28/deploys-are-the-wrong-way-to-change-user-experience/",
    date="2019-10-28",
    license="No license statement found in the fetched page. Short excerpt only.",
    topics=["systems"],
    source="honeycomb-post.html",
    start="Deploying software is a terrible, horrible, no good, very bad way",
    sentences=1,
    notes=[
        "A children's-book cadence used once, then she defines deploy versus release.",
        "The intensifiers are a joke about intensifiers. One joke. Then terms.",
        "Parenthetical aside: '(which most of you do not)'.",
    ],
)
short(
    slug="pudding-dialogue",
    author="Hanah Anderson and Matt Daniels",
    title="The Largest Ever Analysis of Film Dialogue by Gender",
    url="https://pudding.cool/2017/03/film-dialogue/",
    date="2016-04, page fetched 2026-11-30",
    license="No license string found in the fetched HTML. Treated as unclear. Short excerpt only.",
    topics=["ui"],
    source="pudding.html",
    start="Lately, Hollywood has been taking so much shit",
    sentences=1,
    notes=[
        "Swearing in the first screen, then a method (2,000 scripts).",
        "The chart is the argument. The sentence is just angry enough to make you look at it.",
        "They separate lead-character share from total dialogue share. That distinction is the piece.",
    ],
)
short(
    slug="go-maps",
    author="The Go Authors",
    title="Go maps in action",
    url="https://go.dev/blog/maps",
    date="page fetched 2026-11-30",
    license="The Go software is BSD-licensed. The blog page did not state a license for the prose, and code samples on related pages say 'All rights reserved' plus the BSD license for the code. Prose stored as a short excerpt.",
    topics=["systems"],
    source="go-maps.html",
    start="Go provides a built-in map type that implements a hash table",
    sentences=1,
    notes=[
        "Plain definition, then a type signature you can type.",
        "The interesting line on the page is the nil-map behavior, which reads like a footgun note.",
        "Good model for a 'what it is' beat that should stay short.",
    ],
)
short(
    slug="github-oct21",
    author="Jason Warner",
    title="October 21 post-incident analysis",
    url="https://github.blog/news-insights/company-news/oct21-post-incident-analysis/",
    date="2018-10-30, updated 2021-12-19",
    license="No open license found on the GitHub Blog page. Short excerpt only.",
    topics=["databases", "systems"],
    source="github-article.html",
    start="Last week, GitHub experienced an incident that resulted in degraded service",
    sentences=1,
    notes=[
        "The duration is exact: 24 hours and 11 minutes. Not 'about a day'.",
        "The next sentences split what broke from what did not, and say data loss did not happen while reconciliation was still going.",
        "Apology is one sentence, then the timeline. It does not linger.",
    ],
)
short(
    slug="linear-changelog",
    author="Linear",
    title="Changelog entry on review filters",
    url="https://linear.app/changelog",
    date="page fetched 2026-11-30; the visible entry is undated in the extracted text",
    license="No license statement found. Short excerpt only.",
    topics=["ui"],
    source="linear.html",
    start="Your own PRs no longer show in To Review",
    sentences=1,
    notes=[
        "A changelog line that names the old wrong behavior and the condition.",
        "No 'we're excited to announce'. The fix is the sentence.",
        "Good model for a small topic that does not need six beats.",
    ],
)
short(
    slug="bret-magic-ink",
    author="Bret Victor",
    title="Magic Ink",
    url="https://worrydream.com/MagicInk/",
    date="2006-03-15 draft",
    license="No open license found on the page. The page calls itself a draft. Short excerpt only.",
    topics=["ui"],
    source="bret-magic.html",
    start="The ubiquity of frustrating, unhelpful software interfaces",
    sentences=1,
    notes=[
        "He names the field he is about to argue with, in the first sentence.",
        "The page puts a graphic in the first screen and the prose talks about it. That is the layout lesson, not this sentence.",
        "Draft date is on the page: March 15, 2006.",
    ],
)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    # clear old samples so a re-run does not leave stale files
    for old in OUT.glob("*.md"):
        old.unlink()
    count = 0
    rows = []
    for spec in SAMPLES + SHORT:
        body = grab(spec["source"], spec["start"], spec["sentences"])
        if not spec["verbatim"] and words(body) > 24:
            clipped = " ".join(body.split()[:22])
            folded_src = fold(load_text(spec["source"]))
            if fold(clipped) not in folded_src:
                raise SystemExit(f"{spec['slug']} clip is not contiguous: {clipped}")
            body = clipped
        write_sample(
            spec["slug"],
            spec,
            body,
            spec["notes"],
        )
        count += 1
        rows.append(
            (
                spec["slug"],
                spec["author"],
                spec["title"],
                spec["date"],
                spec["url"],
                spec["license"],
                "verbatim" if spec["verbatim"] else "excerpt",
                str(words(body)),
            )
        )
    # SOURCES.md
    lines = [
        "# Sources",
        "",
        "Every corpus item the skill may imitate. Fetched 2026-11-30.",
        "Verbatim means a passage was copied into `references/voice/samples/`.",
        "Excerpt means the sample file holds fewer than 25 words, because the license was missing, unclear, or does not allow redistribution.",
        "",
        "| Sample | Author | Title | Date | URL | License | Stored | Words |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for row in rows:
        slug, author, title, date, url, lic, stored, n = row
        lic_short = lic.replace("|", "/")
        lines.append(
            f"| `{slug}` | {author} | {title} | {date} | {url} | {lic_short} | {stored} | {n} |"
        )
    lines.append("")
    lines.append(f"Count: {count}.")
    lines.append("")
    (ROOT / "SOURCES.md").write_text("\n".join(lines))
    print(f"wrote {count} samples")
    # word check
    for spec in SHORT:
        pass


if __name__ == "__main__":
    main()
