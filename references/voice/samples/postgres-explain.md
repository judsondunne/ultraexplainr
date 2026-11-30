# The PostgreSQL Global Development Group — Using EXPLAIN

- Author: The PostgreSQL Global Development Group
- Title: Using EXPLAIN
- URL: https://www.postgresql.org/docs/current/using-explain.html
- Date: PostgreSQL 19 docs, page fetched 2026-11-30
- License: PostgreSQL License, same terms as the indexes chapter.
- Stored: verbatim excerpt
- Topics: databases

## Text

Examples in this section are drawn from the regression test database after doing a VACUUM ANALYZE , using v18 development sources. You should be able to get similar results if you try the examples yourself, but your estimated costs and row counts might vary slightly because ANALYZE 's statistics are random samples rather than exact, and because costs are inherently somewhat platform-dependent.

## Why it sounds human

- Tells you the examples will not match your machine, and why (VACUUM ANALYZE, v18 sources).
- That is the opposite of a polished single number.
- Then it says which output format a human should read.
