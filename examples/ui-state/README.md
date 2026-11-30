# The list kept the first copy

Markdown only. The bug is a stale array. A toggle would not teach more than the two lists below.

Fictional UI. The script is real. I ran `node examples/ui-state/demo.mjs`.

## What it is

A list of three rows: `ridge`, `locava`, and `notes`. A row is on the screen when `show` is true. `notes` starts hidden.

## The problem

I turned `notes` on. The screen still showed two rows.

## Why it happens

`visibleIds()` ran once, into `stale`. `toggle()` flipped `items`, and nothing read `items` again. The render path was holding the first array.

## How I fixed it

Call `visibleIds(items)` after the toggle. That is `liveRendered` in the script. I did not add a store or a framework. The data was already there.

## The result

From the script, after toggling `notes`:

| render | ids | count |
| --- | --- | --- |
| stale, computed once | ridge, locava | 2 |
| live, read after the toggle | ridge, locava, notes | 3 |

## What is still not great

Nothing here is a component. If a later render caches the list again, the same bug comes back. The fix is "read the source when you draw," and I only checked this script.
