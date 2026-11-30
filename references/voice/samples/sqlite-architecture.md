# D. Richard Hipp and the SQLite authors — Architecture of SQLite

- Author: D. Richard Hipp and the SQLite authors
- Title: Architecture of SQLite
- URL: https://www.sqlite.org/arch.html
- Date: page fetched 2026-11-30
- License: Public domain, same dedication as the rest of the SQLite documentation.
- Stored: verbatim excerpt
- Topics: databases, systems

## Text

SQLite works by compiling SQL text into bytecode , then running that bytecode using a virtual machine. The sqlite3_prepare_v2() and related interfaces act as a compiler for converting SQL text into bytecode.

## Why it sounds human

- One sentence does the whole job: compile, then run.
- Names the file (vdbe.c) on the same page, which is how this docs set keeps talking.
- No analogy, no 'in other words' restatement in the opening.
