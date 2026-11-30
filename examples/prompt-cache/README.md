# The cache key changed every call

Markdown only. The behavior is a hit count. A chart of two bars would repeat the table.

Fictional prompt cache. The script is real. I ran `node examples/prompt-cache/demo.mjs`.

## What it is

200 calls. The prefix is the same every time: "You are a tutor. Answer in one paragraph." (41 characters). The suffix is `Question 0` through `Question 199`.

## The problem

Every call missed. The cache stored 200 entries and hit 0.

## Why it happens

The broken key is the prefix, the suffix, and a tick. The tick stands in for a timestamp. I did not use `Date.now()` in the loop, because the clock can stay on the same millisecond and a few calls would collide. The counter makes each broken key unique, which is what a fresh timestamp does across calls that are not simultaneous.

## How I fixed it

The fixed key is the prefix alone. The suffix is not part of the key. That matches a prefix cache: the stable instructions stay cached, and the question rides along outside the key.

I did not hash the prefix. The string is short, and the Map uses it directly. A hash would not change the hit count in this script.

## The result

| key | hits | misses | entries |
| --- | ---: | ---: | ---: |
| prefix + suffix + tick | 0 | 200 | 200 |
| prefix only | 199 | 1 | 1 |

The one miss on the fixed key is the first call, which fills the Map.

## What is still not great

A prefix-only key returns the cached value even when the suffix changed. That is correct for a cache of the prefix, and wrong if you meant to cache the whole answer. This script stores `prefix.length + suffix.length`, so a hit after the first call returns the first suffix's length, not the new one. I would store the prefix cache separately from the completion. I did not do that here.
