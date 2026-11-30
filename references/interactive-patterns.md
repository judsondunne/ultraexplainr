# Interactive patterns

Hard rule: the reader has to learn something by touching it. If a slider only decorates, use a paragraph, a table, or a static figure.

| Pattern | Use when | Do not use when |
| --- | --- | --- |
| Before/after slider | The same frame has two states and the difference is spatial (a render, a crop, a layout) | The difference is a number. Use a table |
| A/B toggle with live metrics | Switching modes changes a measured time or a count the reader can see update | You would be faking the timer |
| Parameter scrubber | One input changes the picture in a way a sentence cannot (threshold, zoom, n) | The curve is already the lesson. Plot it |
| Algorithm stepper | The state at step k is the point | The algorithm is three lines. Show the lines |
| Tiny map | Positions matter. Canvas or SVG. No tiles, no API key | The data is not spatial |
| Heatmap | Density or a matrix is the claim, and you have the cells | You have three numbers |
| Timeline | Order and duration are the cause | You have no timestamps |
| Flame-style breakdown | You measured inclusive time per section | You are guessing the split |
| Diff view | The fix is a small code change and the words around it are not enough | The diff is huge. Quote the hot lines |
| State machine | The bug is a transition | The states are obvious from one paragraph |
| Request waterfall | The bug is waiting | You do not have the spans |
| Scaling curve | You measured n against time. Log scale when the series spans orders of magnitude | You would be extrapolating the missing points. Leave them blank |

The clustering example uses a map toggle (the reader sees frame time and cluster counts change), a pairwise-line scrubber (the reader sees the comparisons fill in), a static scaling curve (the series was already measured), and a side-by-side of two cell sizes (the shift was measured). It does not animate a fake pop. `flips.fraction` was 1 because the cell was halved, which is nearly guaranteed, so that statistic is disclosed and not used as the symptom.

"No visual" is the right answer for a definition, a naming choice, or a cause that is one sentence.
