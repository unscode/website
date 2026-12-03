---
name: create-branch
description: >-
  Create a git branch from the correct base using this repo's naming
  conventions. Use when the user asks to create a branch, start a feature,
  cut a branch, or switch to a new branch for work.
---

# Create Branch

## Naming

Use `{type}/{short-kebab-description}`:

| Type | When |
|------|------|
| `feat/` | New feature or capability |
| `fix/` | Bug fix |
| `chore/` | Tooling, deps, docs, seed, cleanup |

Examples for this repo: `feat/hero-untangle`, `feat/contact-form`, `fix/mobile-menu`, `chore/agent-rules-readme`.

Rules:
- Lowercase kebab-case only after the slash
- Keep the slug short (2–4 words)
- No ticket numbers unless the user provides one
- If the user gives an exact name, use it verbatim

## Base branch

Default base: `develop` (this repo's default).

Use another base only when the user names one (e.g. `main`, or stack onto an existing feature branch).

## Workflow

1. **Confirm intent** — Infer type + slug from the task. If ambiguous, ask once with a suggested name.
2. **Check state**:
   ```bash
   git status -sb
   git fetch origin
   ```
3. **Update base** (if working tree is clean, or user OK with leaving local changes):
   ```bash
   git checkout develop
   git pull --ff-only origin develop
   ```
4. **Create and switch**:
   ```bash
   git checkout -b type/short-kebab-description
   ```
5. **Report** — Branch name, base, and whether the working tree had uncommitted changes.

## Hard rules

- Do not create a branch unless the user asked to (or this skill was explicitly invoked for that purpose).
- Do not push unless the user asks.
- Never push to `main` or `develop`. Push only topic branches (`feat/`, `fix/`, `chore/`, etc.) and use a PR to merge.
- Do not use `git checkout -b` on top of a dirty unrelated branch without saying so; prefer branching from an up-to-date `develop`.
- Never force-push, hard-reset, or delete branches as part of this skill.
- Do not change repository or global Git configuration.

## Dirty working tree

If there are uncommitted changes:
- Prefer creating the branch anyway (`git checkout -b` keeps local changes) when those changes belong on the new branch.
- If changes should stay on the current branch, stop and ask before stashing or switching.
- Do not run `git stash` unless the user approves.

## After creation

Stop after checkout unless the user also asked to commit, implement, or open a PR.
