---
name: create-commit
description: >-
  Stage relevant changed files and create a git commit with a message that
  matches this repo's style. Use when the user asks to commit, stage and
  commit, save changes, or write a commit message for current work.
---

# Create Commit

## When to run

Only create a commit when the user explicitly asks to commit (or invokes this skill for that purpose). Do not commit opportunistically after other tasks.

## Workflow

Run these in parallel first:

```bash
git status -sb
git diff && git diff --cached
git log -8 --format='%s'
```

Then:

1. **Decide what to stage** — Include only files that belong in this commit. Exclude secrets (`.env`, credentials, keys). Warn if the user asks to commit those.
2. **Draft the message** — Match recent `git log` style. Focus on *why*, not a file list. 1–2 sentences; subject as a complete sentence (sentence case, no trailing period required). Prefer verbs like Add / Update / Fix / Refactor / Implement.
3. **Stage explicitly** — Prefer named paths over broad globs when the intent is narrow. Use `git add -- path1 path2` (or `git add -A -- path/` for a new directory that is the whole change).
4. **Commit via HEREDOC**:
   ```bash
   git commit -m "$(cat <<'EOF'
   Message here.

   EOF
   )"
   ```
5. **Verify** — `git status -sb` after the commit. Report branch, commit subject, and anything left unstaged.

## Message style (this repo)

Examples of good subjects:

- `Use logo colors and redesign hero with untangle illustration`
- `Apply the-box visual design to landing page`
- `Add Vercel Speed Insights to the root layout`

Do not invent Conventional Commit prefixes (`feat:`, `fix:`) unless recent commits on the branch already use them.

## Hard rules

- Do not push unless the user asks.
- Never push to `main` or `develop`. Push only the current topic branch; merge via PR.
- Do not skip hooks (`--no-verify`, etc.) unless the user explicitly requests it.
- Do not amend unless the user explicitly asks **and** the HEAD commit was created by you in this conversation **and** it has not been pushed. If a commit fails because of a hook, fix the issue and create a **new** commit (do not amend).
- Never force-push, hard-reset, or discard user changes as part of this skill.
- Do not change repository or global Git configuration.
- If there is nothing to commit, say so and do not create an empty commit.

## Staging tips

- New skill/docs under `.agents/`: stage the directory that was added.
- Mixed unrelated changes: commit only what the user asked for; leave the rest unstaged and mention it.
- Already-staged + unstaged: review both; unstage files that should not be in this commit before committing.
