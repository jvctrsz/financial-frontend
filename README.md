# Zaimu — controle financeiro (front)

SPA em React 19 + Vite + TypeScript para acompanhar salário, lançamentos, cartões e gastos por período. Consome a API `financial-api` (NestJS).

## Rodando

```bash
cp .env.example .env   # VITE_API_URL aponta para a API
npm ci
npm run dev
```

## Scripts

| Script              | O que faz                                    |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento                  |
| `npm run build`     | Checagem de tipos e build de produção        |
| `npm run lint`      | ESLint                                       |
| `npm run test:run`  | Testes unitários e de rotas (Vitest + MSW)   |
| `npm run test:e2e`  | Testes e2e (Playwright, API simulada)        |

## Stack

React Router, SWR (dados), Jotai (sessão), Formik + Yup (formulários), Tailwind, Headless UI, Heroicons, axios.

## Deploy

Vercel (`vercel.json`): rewrite da SPA e headers de segurança. A CSP libera `connect-src` para qualquer origem `https:`, então a API de produção precisa estar em HTTPS.
