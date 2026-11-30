# The Rust Project Developers — What Is Ownership?

- Author: The Rust Project Developers
- Title: What Is Ownership?
- URL: https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html
- Date: The Rust Programming Language, page fetched 2026-11-30
- License: MIT. The book repository LICENSE-MIT is copyright 2010 The Rust Project Developers. Fetched from raw.githubusercontent.com/rust-lang/book/main/LICENSE-MIT.
- Stored: verbatim excerpt
- Topics: systems

## Text

Ownership is a set of rules that govern how a Rust program manages memory. All programs have to manage the way they use a computer’s memory while running. Some languages have garbage collection that regularly looks for no-longer-used memory as the program runs; in other languages, the programmer must explicitly allocate and free the memory. Rust uses a third approach: Memory is managed through a system of ownership with a set of rules that the compiler checks.

## Why it sounds human

- Three-way contrast (garbage collection, manual free, ownership) because there are three real options, not because three sounds complete.
- Short sentence after the setup: 'None of the features of ownership will slow down your program while it's running.'
- Second person shows up only once the rule has a consequence.
