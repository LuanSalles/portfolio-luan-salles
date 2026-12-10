# Luan Salles | Portfólio

O projeto da Vercel publica o conteúdo estático de `portfolio/`. A página principal está em português e a versão em inglês fica em `/en/`.

Para revisar a mesma pasta em PowerShell, execute `python -m http.server 4173 --bind 127.0.0.1 --directory portfolio` e abra http://127.0.0.1:4173/. Os testes do portfólio podem ser executados com `node --test tests/portfolio.test.mjs`.

## Vulan (versão comercial preservada)

O [repositório da Vulan](https://github.com/LuanSalles/vulan-site) mantém o [site comercial ativo](https://vulan-site.vercel.app/). As instruções abaixo descrevem o legado comercial preservado em `app/` e `site/`.

## Objetivo

Transformar o antigo portfólio pessoal em um site de empresa. A Vulan comunica serviços, benefícios, processo, case real, orçamento, páginas legais e contato.

## Páginas

- `/`
- `/servicos`
- `/projetos`
- `/projetos/alquimia-do-bonsai`
- `/sobre`
- `/contato`
- `/orcamento`
- `/politica-de-privacidade`
- `/termos-de-uso`

## Serviços apresentados

- Landing Page
- Site Institucional
- Catálogo
- Catálogo com painel administrativo
- Manutenção sob demanda ou plano opcional

## Case principal

[Alquimia do Bonsai](https://alquimiadobonsai.com)

O case apresenta contexto, necessidade, solução desenvolvida e resultado comprovável, sem métricas inventadas.

## Tecnologias

- Next.js
- React
- TypeScript
- CSS
- JavaScript
- Vercel

## Como executar

```bash
npm install
npm run dev
```

Gerar HTML estático:

```bash
node scripts/generate-static-site.mjs
```

Build:

```bash
npm run build
```

Testes:

```bash
node --test tests/rendered-html.test.mjs
```
