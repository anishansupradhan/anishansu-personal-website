---
title: "Rewriting my dotfiles in a weekend"
date: 2026-11-18
tag: tooling
summary: "What I kept, what I deleted, and why my shell now starts about 300ms faster."
readTime: "5 min"
---

## Why bother

My dotfiles had grown for six years without a single cleanup. Every new tool added a few lines to `~/.zshrc` and nothing ever left. Opening a new terminal tab took almost half a second, which is long enough to notice every time.

So I gave myself one weekend and one rule: if I couldn’t remember why a line was there, it went.

### Measure first

Before touching anything I ran `zsh -i -c exit` through `hyperfine` to get a baseline. The slowest parts were a version manager hook and a prompt that called git on every keystroke.

- Replaced the version manager hook with a lazy loader
- Swapped the prompt for a tiny async one
- Moved machine-specific config into a separate, untracked file

### What I’d do differently

Keep a short comment above anything non-obvious. Future me deleted a few lines that past me actually needed, and had to dig through git history to find them again.
