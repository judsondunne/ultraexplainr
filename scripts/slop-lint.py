#!/usr/bin/env python3
"""Flag AI-writing tells in explainer prose.

Thresholds are deliberately loose enough that the human corpus samples pass,
including Judson Dunne's about page, and tight enough that a short stacked
ChatGPT paragraph fails. A single human "not just" is not a failure. A pile
of them, plus banned words, is.

Code spans are ignored. If a markdown file has a "## Text" section, only that
section is linted, so the voice notes around a corpus sample are not scored.

Exit 0 when the text is under every threshold. Exit 1 otherwise.
Exit 2 on usage errors.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

# Hard fails on sight. These are the words and openers the voice notes treat
# as machine dialect, not as ordinary English. Technical uses of "key" and
# "landscape" (a literal landscape, a database key) are not in this list.
BANNED = [
    "delve",
    "delves",
    "delving",
    "tapestry",
    "pivotal",
    "leverage",
    "leveraging",
    "seamless",
    "seamlessly",
    "robust",
    "crucial",
    "nestled",
    "groundbreaking",
    "it's worth noting",
    "it is worth noting",
    "in today's",
    "let's dive",
    "lets dive",
    "let's explore",
    "without further ado",
    "great question",
    "i hope this helps",
    "the future looks bright",
    "exciting times",
    "that is the real win",
    "let that sink in",
    "at its core",
    "in the ever-evolving",
    "multifaceted",
    "underscore the",
    "plays a key role",
    "a testament to",
]

# Closers that restate a paragraph instead of adding a fact.
APHORISM = re.compile(
    r"^(that|this|it)\s+(is|was|shows|matters|means|remains)\b",
    re.I,
)

NOT_BUT = re.compile(
    r"\bnot\s+(?:just|only|merely)\b.{0,80}?\bbut\b|\bit(?:'s| is) not\b.{0,60}?\bit(?:'s| is)\b",
    re.I | re.S,
)

TRIPLET = re.compile(
    r"\b([A-Za-z][\w'-]{1,14}),\s+([A-Za-z][\w'-]{1,14}),?\s+and\s+([A-Za-z][\w'-]{1,14})\b"
)

BOLD_BULLET = re.compile(r"^\s*[-*]\s+\*\*[^*\n]{1,80}\*\*", re.M)
BULLET = re.compile(r"^\s*[-*]\s+", re.M)
EMDASH = re.compile(r"—|–")


def extract(text: str) -> str:
    if "## Text" in text:
        text = text.split("## Text", 1)[1]
        if "## " in text:
            text = text.split("\n## ", 1)[0]
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"`[^`\n]+`", " ", text)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"<[^>]+>", " ", text)
    return text


def sentences(text: str) -> list[str]:
    parts = re.split(r"(?<=[.?!])\s+", text.strip())
    return [p.strip() for p in parts if re.search(r"[A-Za-z]", p)]


def words(text: str) -> list[str]:
    return re.findall(r"[A-Za-z0-9']+", text)


def paragraph_closers(text: str) -> int:
    count = 0
    for para in re.split(r"\n\s*\n", text):
        sents = sentences(para)
        if not sents:
            continue
        last = sents[-1]
        w = words(last)
        if len(w) <= 7 and APHORISM.match(last):
            count += 1
    return count


def analyze(text: str) -> dict:
    raw = extract(text)
    wds = words(raw)
    n_words = max(len(wds), 1)
    sents = sentences(raw)
    lengths = [len(words(s)) for s in sents if words(s)]
    if len(lengths) >= 2:
        mean = sum(lengths) / len(lengths)
        var = sum((x - mean) ** 2 for x in lengths) / len(lengths)
        cv = (var ** 0.5) / mean if mean else 0
    else:
        mean = lengths[0] if lengths else 0
        cv = None
    banned_hits = []
    low = raw.lower()
    for phrase in BANNED:
        if phrase in low:
            banned_hits.append(phrase)
    dashes = len(EMDASH.findall(raw))
    not_but = len(NOT_BUT.findall(raw))
    triplets = len(TRIPLET.findall(raw))
    bullets = len(BULLET.findall(raw))
    bold_bullets = len(BOLD_BULLET.findall(raw))
    closers = paragraph_closers(raw)
    return {
        "words": len(wds),
        "sentences": len(lengths),
        "mean_sentence": round(mean, 2),
        "sentence_cv": None if cv is None else round(cv, 3),
        "em_dashes": dashes,
        "em_dashes_per_1k": round(1000 * dashes / n_words, 2),
        "not_but": not_but,
        "triplets": triplets,
        "bullets": bullets,
        "bold_bullets": bold_bullets,
        "aphorism_closers": closers,
        "banned": banned_hits,
    }


def failures(stats: dict) -> list[str]:
    """Threshold notes live next to the checks.

    Banned phrase: one hit fails. The corpus samples do not use these.
    Em dashes: more than 8 per 1,000 words. One dash in a short post is fine.
      Eight per thousand is already a dash every couple of sentences.
    not-X-but-Y: more than 1 per 200 words, and at least 3. Judson's about
      page has a few real contrasts in ~1,200 words and must pass.
    Triplets: more than 1 per 150 words, and at least 4. Real lists of three
      (iOS, Android, and web) should not fail a long page.
    Bold-label bullets: more than half of bullets, once there are 4 or more.
    Sentence CV: below 0.25 only when there are at least 8 sentences. Flat
      rhythm is the tell. Short excerpts are not scored.
    Aphorism closers: 2 or more in one document.
    """
    out = []
    n = stats["words"]
    if stats["banned"]:
        out.append("banned phrases: " + ", ".join(stats["banned"]))
    if n >= 80 and stats["em_dashes_per_1k"] > 8:
        out.append(
            f"em dashes {stats['em_dashes_per_1k']} per 1,000 words (max 8)"
        )
    if stats["not_but"] >= 3 and stats["not_but"] > n / 200:
        out.append(f"not-X-but-Y count {stats['not_but']} is dense for {n} words")
    if stats["triplets"] >= 4 and stats["triplets"] > n / 150:
        out.append(f"triplet count {stats['triplets']} is dense for {n} words")
    if stats["bullets"] >= 4 and stats["bold_bullets"] / stats["bullets"] > 0.5:
        out.append(
            f"bold-label bullets {stats['bold_bullets']} of {stats['bullets']}"
        )
    if stats["sentence_cv"] is not None and stats["sentences"] >= 8:
        if stats["sentence_cv"] < 0.25:
            out.append(
                f"sentence-length CV {stats['sentence_cv']} is too flat (min 0.25)"
            )
    if stats["aphorism_closers"] >= 2:
        out.append(f"aphorism closers {stats['aphorism_closers']} (max 1)")
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description="Lint explainer prose for AI tells.")
    parser.add_argument("paths", nargs="+", type=Path)
    parser.add_argument("--json", action="store_true", help="print stats only")
    args = parser.parse_args()
    failed = False
    for path in args.paths:
        text = path.read_text()
        stats = analyze(text)
        problems = failures(stats)
        print(f"{path}")
        print(
            f"  words={stats['words']} sentences={stats['sentences']} "
            f"mean={stats['mean_sentence']} cv={stats['sentence_cv']} "
            f"dashes/1k={stats['em_dashes_per_1k']} not_but={stats['not_but']} "
            f"triplets={stats['triplets']} bold_bullets={stats['bold_bullets']}/"
            f"{stats['bullets']} closers={stats['aphorism_closers']}"
        )
        if problems:
            failed = True
            for problem in problems:
                print(f"  FAIL {problem}")
        else:
            print("  ok")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
