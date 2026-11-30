# Evidence

Every sentence that states a fact traces to one of:

- a file and a line you opened
- a command you ran, with the output kept (a JSON file, a test log)
- a sentence the user wrote, quoted

If none of those exist, write `[unverified]` in the draft and list it in the delivery note. Do not round a missing number into "about 10x."

Charts and timings come from code that ran. A live browser number is labeled as live. A bench number is labeled with the runtime, the CPU string, and the timestamp of the run.

Derived arithmetic is allowed when you show it: `0.0135 × 640 = 8.64` is the measured fraction times a stated width. Do not hide the multiplication.

Do not cite a commit, a benchmark, or a quote you did not retrieve. Company blog posts in the corpus are short excerpts. Do not expand them from memory.

When the code and the user's description disagree, the code goes in the explainer and the disagreement goes in the ledger.
