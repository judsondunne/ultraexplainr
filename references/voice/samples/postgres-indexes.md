# The PostgreSQL Global Development Group — Introduction to indexes

- Author: The PostgreSQL Global Development Group
- Title: Introduction to indexes
- URL: https://www.postgresql.org/docs/current/indexes-intro.html
- Date: PostgreSQL 19 docs, page fetched 2026-11-30
- License: PostgreSQL License. postgresql.org/about/licence/ grants permission to copy the software and its documentation if the copyright notice and license paragraphs are kept. See NOTICE.md.
- Stored: verbatim excerpt
- Topics: databases

## Text

With no advance preparation, the system would have to scan the entire test1 table, row by row, to find all matching entries. If there are many rows in test1 and only a few rows (perhaps zero or one) that would be returned by such a query, this is clearly an inefficient method.

## Why it sounds human

- Explains the cost with a specific table name (test1) instead of 'the data'.
- The book-index analogy shows up after the concrete failure, not before it.
- Parenthetical '(perhaps zero or one)' is a person hedging with a real range.
