# 🌐 Unscode website

Site institucional da [Unscode](https://www.unscode.com) — desenvolvimento de software: aplicações web, APIs e integrações, dados, cloud e UX. Uma landing page única, em português (`lang="pt-BR"`), com temas claro e escuro.

## 🧰 Stack

| | Tecnologia | Uso |
|---|---|---|
| ⚛️ | [Next.js 16](https://nextjs.org/) (App Router) + React 18 | Páginas e componentes, `output: "standalone"` |
| 🟦 | TypeScript (`strict`) | Tipagem em todo o `src/` |
| 🎨 | CSS próprio + Tailwind CSS 3 | Tokens e componentes em `globals.css`; utilitários do Tailwind para ajustes pontuais |
| 🔤 | `next/font` — Inter e IBM Plex Mono | Texto e trechos de código |
| 📈 | Vercel Analytics + Speed Insights | Métricas de uso e de performance |
| 🏷️ | Google Tag Manager (`GTM-PPCT2T73`) | Carrega o Google Analytics 4 e outras tags; só em produção (fora do dev e dos previews da Vercel) |
| 🐳 | Docker (`node:22-alpine`, ARM64) | Build e execução de produção |

## 🎨 Design

- **Paleta:** base grafite quente (`#141118`) com destaques discretos tirados da logo — degradê laranja `#ff9640` → coral `#fc4055` → magenta `#e31587`.
- **Tokens:** todos em `:root` / `html.dark` no `src/app/globals.css` (`--w-base`, `--w-accent`, `--w-surface-*`, `--w-ink`…). Mude as cores ali, não nos componentes.
- **Tema:** `system` / claro / escuro, salvo no `localStorage` e aplicado antes da hidratação (script em `layout.tsx`).
- **Hero:** ilustração SVG animada (`HeroUntangle.tsx`) — fios soltos entram no núcleo `</>` e saem organizados até Web, APIs, Dados, Cloud e UX.
- **Ícones e imagem social:** gerados a partir do símbolo da logo (`scripts/brand-assets/mark.svg`) — favicon, `icon.svg`, `apple-icon.png`, ícones do manifest e `opengraph-image.png`. Para regenerar:

  ```bash
  docker run --rm -v "$PWD":/w -w /w mcr.microsoft.com/playwright/python:v1.49.0-jammy \
    bash -c "pip install -q playwright==1.49.0 && python scripts/brand-assets/generate.py"
  ```

- **SEO:** metadata (Open Graph, Twitter, canonical) em `layout.tsx`, dados do site em `site.ts`, `robots.ts`, `sitemap.ts`, `manifest.ts` e JSON-LD (`ProfessionalService`, `WebSite`, `FAQPage`) no `page.tsx`.
- **Acessibilidade:** link "pular para o conteúdo", foco visível, `aria-*` nas ilustrações e respeito a `prefers-reduced-motion`.

## 🗂️ Estrutura

```text
src/app/
├── layout.tsx            # fontes, metadata/SEO, tema, Analytics
├── site.ts               # nome, URL, descrição, palavras-chave e ID do GTM
├── robots.ts · sitemap.ts · manifest.ts
├── favicon.ico · icon.svg · apple-icon.png · opengraph-image.png
├── page.tsx              # landing: hero → desafio → serviços → entrega → processo → integrações → stack → FAQ → contato
├── globals.css           # tokens de design e estilos das secções
└── components/
    ├── SiteHeader.tsx    # header fixo + menu mobile
    ├── GoogleTagManager.tsx # script + noscript do GTM (só em produção)
    ├── HeroUntangle.tsx  # ilustração animada do hero
    ├── HeaderRotatingPhrase.tsx
    ├── ThemeToggle.tsx
    ├── ScrollReveal.tsx  # animação de entrada ao rolar
    ├── navLinks.ts
    └── icons/            # SVGs (logo Unscode etc.)
```

Alias de import: `@/*` → `./src/*`.

## 🚀 Rodando localmente

> 🐳 A máquina de desenvolvimento não tem Node instalado — tudo roda via Docker.

```bash
# 📦 Instalar dependências
docker run --rm -v "$PWD":/app -w /app node:22-alpine npm ci

# 🔥 Dev server com hot reload → http://localhost:3000
docker run --rm -it -p 3000:3000 -v "$PWD":/app -w /app node:22-alpine npm run dev -- -H 0.0.0.0

# 🏗️ Build de produção (imagem standalone) → http://localhost:3000
docker compose up -d --build
```

Com Node instalado, os scripts do `package.json` funcionam direto:

| Comando | O que faz |
|---|---|
| `npm run dev` | 🔥 Dev server em `localhost:3000` |
| `npm run build` | 🏗️ Build de produção |
| `npm run start` | ▶️ Serve o build |
| `npm run lint` | ⚠️ Quebrado no Next 16 — o `next lint` foi removido (ver abaixo) |

## ✅ Checagens antes do PR

```bash
# 🔎 Tipos
docker run --rm -v "$PWD":/app -w /app node:22-alpine node node_modules/typescript/bin/tsc --noEmit -p .

# 🏗️ Build
docker compose build
```

> ⚠️ **Lint pendente:** o script `lint` ainda chama `next lint`, que não existe no Next 16. Falta migrar para o ESLint CLI (`eslint .` com flat config).

## 🌿 Fluxo de trabalho

- 🌱 **Branches:** `{tipo}/descricao-curta` (`feat/`, `fix/`, `chore/`) a partir de `develop`.
- ✍️ **Commits:** frase curta no imperativo, em inglês, focada no porquê (ex.: `Use logo colors and redesign hero`).
- 🔀 **PRs:** sempre para `develop`, título em Conventional Commits (`feat: …`, `fix: …`, `chore: …`) e corpo no [template com emojis](.github/PULL_REQUEST_TEMPLATE.md). Releases: PR de `develop` → `main`.
- 🚫 **Nunca** push direto em `main` ou `develop`.

## 🤖 Agentes de IA

As regras para Claude Code, Cursor e afins estão em [`AGENTS.md`](AGENTS.md) (o `CLAUDE.md` aponta para ele):

- 📚 Skills de git em [`.agents/skills/`](.agents/skills/) — `create-branch`, `create-commit`, `create-pr`, `github-issue-template`
- 📏 Regras do Cursor em [`.cursor/rules/`](.cursor/rules/)
- 🛡️ Hooks em [`.cursor/hooks/`](.cursor/hooks/) que bloqueiam comandos destrutivos (`rm -rf`, `git reset --hard`, force-push na `main`) e a leitura de segredos (`.env`, chaves)

## 📬 Formulário de contato

A seção **Contato** envia para `POST /api/contato` (`src/app/api/contato/route.ts`), que valida os campos, confere o Captcha ([Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/)) e grava uma linha na planilha **Contatos do site Unscode** do Google Drive por meio de um Apps Script ([`scripts/contact-sheet/Code.gs`](scripts/contact-sheet/Code.gs), com as instruções de instalação no topo).

| Variável | Onde | O que é |
|---|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Vercel (build) | Chave pública do widget Turnstile |
| `TURNSTILE_SECRET_KEY` | Vercel | Chave secreta do Turnstile |
| `SHEETS_WEBHOOK_URL` | Vercel | URL `/exec` do Apps Script publicado como app da Web |
| `SHEETS_WEBHOOK_SECRET` | Vercel e Apps Script (`WEBHOOK_SECRET`) | Segredo compartilhado entre o site e o script |

Para testar localmente, use as [chaves de teste do Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) num `.env.local` (veja `.env.example`).

## ☁️ Deploy

- ▲ **Vercel:** cada PR ganha um deploy de preview (check *Vercel* no PR); produção sai da `main`.
- 🌍 **Domínio:** o canônico é `https://www.unscode.com` (`SITE.url` em `src/app/site.ts`); `unscode.com` redireciona para ele.
- 🐳 **Docker:** `docker compose up -d --build` sobe a imagem standalone (`unscode-website:arm64`) na porta `3000`, com healthcheck.
