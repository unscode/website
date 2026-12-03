# 🤖 Agents

Regras para agentes de IA (Claude Code, Cursor, Codex…) neste repositório.

## 🌿 Git: branch, commit e PR

Antes de agir, leia e siga a skill correspondente:

| Intenção | Skill |
|----------|-------|
| Criar / começar uma branch | [`.agents/skills/create-branch/SKILL.md`](.agents/skills/create-branch/SKILL.md) |
| Fazer stage e commit | [`.agents/skills/create-commit/SKILL.md`](.agents/skills/create-commit/SKILL.md) |
| Abrir um pull request | [`.agents/skills/create-pr/SKILL.md`](.agents/skills/create-pr/SKILL.md) |
| Escrever a descrição de uma issue | [`.agents/skills/github-issue-template/SKILL.md`](.agents/skills/github-issue-template/SKILL.md) |

- Branches `{tipo}/descricao-curta` a partir de `develop`; PRs sempre para `develop`.
- Título do PR em Conventional Commits (`feat:`, `fix:`, `chore:`…), corpo seguindo [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) com os emojis.
- **Nunca** faça push para `main` ou `develop`, force-push, `git reset --hard` ou mude a configuração do Git.
- Só crie branch, commit ou PR quando o usuário pedir.

## 🐳 Node só via Docker

Não há Node instalado na máquina: rode `npm`, `tsc` e `next` dentro do container (`npm run lint` está quebrado no Next 16). Comandos em [`.cursor/rules/docker-only.mdc`](.cursor/rules/docker-only.mdc).

## 🧭 Projeto

Stack, estrutura e convenções de código: [`.cursor/rules/project.mdc`](.cursor/rules/project.mdc) e [`.cursor/rules/next-react-typescript.mdc`](.cursor/rules/next-react-typescript.mdc).
