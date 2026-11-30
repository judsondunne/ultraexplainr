# D. Richard Hipp and the SQLite authors — Query Planning

- Author: D. Richard Hipp and the SQLite authors
- Title: Query Planning
- URL: https://www.sqlite.org/queryplanner.html
- Date: page fetched 2026-11-30; document is undated on the page
- License: Public domain. sqlite.org/copyright.html says the code and documentation are dedicated to the public domain.
- Stored: verbatim excerpt
- Topics: databases

## Text

For any given SQL statement, there might be hundreds or thousands or even millions of different algorithms of performing the operation. All of these algorithms will get the correct answer, though some will run faster than others. The query planner is an AI that tries to pick the fastest and most efficient algorithm for each SQL statement. Most of the time, the query planner in SQLite does a good job.

## Why it sounds human

- Opens on the size of the search space, not on a greeting.
- The phrase 'an AI' for a 1970s-style planner is a dated word choice, left in.
- It admits the planner is usually good and sometimes not, in the next sentence of the same page.
- Sentence lengths swing: a long inventory, then a short judgment.
