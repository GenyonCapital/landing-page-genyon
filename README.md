# GENYON — Landing (Final)

**Status:** pronto para commit e deploy na Vercel.

## Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- framer-motion + lucide-react (icons)

## Como correr localmente
```bash
npm i
npm run dev
```

## Build de produção
```bash
npm run build
npm start
```

## Deploy na Vercel
1. Cria um novo projeto em https://vercel.com (ou usa o existente).
2. Faz **Import** a partir do repositório (ou arrasta a pasta).
3. Framework: **Next.js** (auto-detect).
4. Sem variáveis obrigatórias.
5. Deploy.

> Dica: podes fazer `vercel --prod` a partir desta pasta.

## Estrutura
- `app/page.tsx` — Landing completa (Hero, Sistema Day/Night, Ciência, Social Proof, Pré‑encomenda, FAQ, Footer)
- `app/layout.tsx` — Metadata + fonts
- `app/globals.css` — Tailwind + estilos base
- `public/` — `favicon.svg` e `og.svg`

## Notas legais
- Não contém alegações terapêuticas.
- Inclui disclaimer e distinção explícita de fármacos (semaglutida).
