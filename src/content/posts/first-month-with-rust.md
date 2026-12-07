---
title: "Notes from my first month with Rust"
date: 2026-10-30
tag: rust
summary: "The borrow checker stopped feeling like a wall once I started treating it like a code reviewer."
readTime: "7 min"
---

## The first week was rough

I came in expecting a steep curve and still underestimated it. Simple things like passing a `String` into a function and using it afterwards turned into ten-minute detours.

What helped was reading the compiler errors slowly. They are long, but they usually tell you exactly what to change.

### Things that clicked

- Ownership is about who cleans up, not about who can read
- Reach for &str in arguments and String in structs
- Result and the ? operator make error handling feel light

### What I built

A small CLI that renames photos by the date they were taken. It is about 200 lines, uses `clap` for arguments, and it is the first tool I’ve written that I trust to run on my whole library.
