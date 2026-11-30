# The PostgreSQL Global Development Group — Introduction to MVCC

- Author: The PostgreSQL Global Development Group
- Title: Introduction to MVCC
- URL: https://www.postgresql.org/docs/current/mvcc-intro.html
- Date: PostgreSQL 19 docs, page fetched 2026-11-30
- License: PostgreSQL License, same terms as the indexes chapter.
- Stored: verbatim excerpt
- Topics: databases

## Text

This means that each SQL statement sees a snapshot of data (a database version ) as it was some time ago, regardless of the current state of the underlying data. This prevents statements from viewing inconsistent data produced by concurrent transactions performing updates on the same data rows, providing transaction isolation for each database session.

## Why it sounds human

- Defines the mechanism by what a statement is allowed to see.
- The second sentence names the failure it prevents: inconsistent data from concurrent updates.
- Later on the same page it states the trade in one line: reading never blocks writing.
