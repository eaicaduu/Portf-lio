# Portfólio — React + TypeScript + Vite

Template de portfólio para programador, com um visual de "relatório de produção" (painel monoespaçado, tabela de projetos, linha do tempo) em vez do card genérico de sempre.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:5173.

## Build de produção

```bash
npm run build
npm run preview
```

## Editando o conteúdo

Todo o conteúdo (nome, cargo, habilidades, projetos, experiências, contato) fica em
`src/data.ts`. Não é preciso mexer nos componentes para trocar os textos — só editar
esse arquivo.

## Estrutura

```
src/
  data.ts              conteúdo editável
  index.css            tokens de design (cores, tipografia)
  components.css       estilos dos componentes
  App.tsx              monta as seções
  components/
    Header.tsx
    Hero.tsx           painel "relatório" (elemento de assinatura)
    About.tsx          grade de habilidades
    Projects.tsx       tabela de projetos
    Experience.tsx     linha do tempo
    Contact.tsx
    Footer.tsx
```

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `--bg` | `#1b1f1a` | fundo |
| `--bg-panel` | `#21261f` | painéis, cabeçalhos de tabela |
| `--accent-amber` | `#d4a24c` | destaque principal, CTA |
| `--accent-moss` | `#8fae7c` | destaque secundário, status |
| `--text` | `#ece8da` | texto principal |

Fontes: **Fraunces** (títulos), **IBM Plex Sans** (corpo), **IBM Plex Mono** (dados/rótulos).

## Deploy

Funciona em qualquer host de site estático (Vercel, Netlify, GitHub Pages) — basta
rodar `npm run build` e publicar a pasta `dist/`.
