# Trigger check

`skill-creator` is not installed in this environment. This is a written check against the `description` in `SKILL.md`, not a live model eval.

The description should fire when the user wants an explanation of work they did or of a system they are looking at, including an interactive or a postmortem.

## Should trigger

- "Explain this bugfix."
- "Walk me through what I changed."
- "Write an explainer for the clustering change."
- "What was wrong, why did it happen, and how did we fix it?"
- "Turn this diff into a postmortem."
- "Make an interactive diagram of how this works."

## Should not trigger

- "Fix the null pointer."
- "Review this PR for bugs."
- "Write a launch tweet."
- "What's 2 + 2?"
- "Rename this function to getUser."
- "Deploy the service."

The negative set is about doing the work, selling it, or answering something that is not an explanation. "Explain this bug" triggers. "Fix this bug" does not.
