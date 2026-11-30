# The Rust Project Developers — Recoverable Errors with Result

- Author: The Rust Project Developers
- Title: Recoverable Errors with Result
- URL: https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html
- Date: The Rust Programming Language, page fetched 2026-11-30
- License: MIT, same book license as the ownership chapter.
- Stored: verbatim excerpt
- Topics: systems

## Text

Most errors aren’t serious enough to require the program to stop entirely. Sometimes when a function fails, it’s for a reason that you can easily interpret and respond to.

## Why it sounds human

- Opens by shrinking the problem: most errors are not fatal.
- The example is a file that is not there, and the response is to create it. Specific, boring, useful.
- Contractions stay in ('aren't', 'it's').
