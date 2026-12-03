---
name: create-pr
description: >-
  Open a GitHub pull request against develop with Conventional Commit titles
  and the repo's emoji PR template. Use when the user asks to create a PR,
  open a pull request, or publish a branch for review.
---

# Create Pull Request

## Title (required format)

Use Conventional Commits in the **PR title** (English, lowercase after the prefix):

```text
{type}: {short imperative summary}
```

| Type | When | Emoji vibe |
|------|------|------------|
| `feat` | New capability | ✨ |
| `fix` | Bug fix | 🐛 |
| `chore` | Tooling, deps, seeds, cleanup | 🧹 |
| `refactor` | Internal restructure, same behavior | ♻️ |
| `perf` | Performance | ⚡ |
| `docs` | Documentation only | 📝 |
| `test` | Tests only | 🧪 |
| `ci` | CI / workflows | 👷 |

Rules:
- One type only; pick the primary intent of the PR
- Summary in English, ~50–72 chars when practical
- No trailing period; no ticket IDs unless the user provides one
- Match the branch type when possible (`feat/…` → `feat: …`)

Examples:
- `feat: redesign hero with logo colors`
- `fix: keep mobile menu open on orientation change`
- `chore: add agent rules and emoji pull request template`

## Body

Fill `.github/PULL_REQUEST_TEMPLATE.md` via `gh pr create` HEREDOC:

1. Keep the emoji section headings from the template
2. Write a concrete **🚀 O que mudou?** (1–3 bullets, why/impact)
3. Check the matching **🎯 Tipo de mudança** box
4. Fill **🧪 Plano de teste** with runnable checklist items (Node/npm commands run via Docker — see `.cursor/rules/docker-only.mdc`)
5. Add **📎 Notas para review** only when useful (trade-offs, risky files)

Do not strip emojis from the template. Do not replace it with a bare “Summary / Test plan” stub.

## Workflow

1. **Read this skill** before `gh pr create`.
2. Gather state in parallel:
   ```bash
   git status -sb
   git diff && git diff --cached
   git log --oneline origin/develop..HEAD
   git diff --stat origin/develop...HEAD
   ```
3. Ensure the topic branch is pushed (`git push -u origin HEAD`). Never push to `main` or `develop`.
4. Create the PR against **`develop`** unless the user names another base:
   ```bash
   gh pr create --base develop --title "feat: short summary" --body "$(cat <<'EOF'
   …template filled…
   EOF
   )"
   ```
5. Return the PR URL.

## Hard rules

- Do not open a PR unless the user asked (or this skill was invoked for that purpose).
- Never target `main`/`develop` as the head branch to push into; head must be `feat/` / `fix/` / `chore/` / etc.
- Prefer `--base develop`.
- If the working tree has uncommitted work the user expected in the PR, stop and ask before opening an incomplete PR.
- Do not change git config.
