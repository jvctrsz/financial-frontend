# Zaimu — controle financeiro (front)

SPA para controle financeiro pessoal, construída com React 19, Vite e TypeScript. Consome
a [`financial-api`](https://github.com/jvctrsz/financial_api) (NestJS).

**Demo:** [zaimufinanceiro.vercel.app](https://zaimufinanceiro.vercel.app)

As regras de negócio (saldo, períodos e faturas) ficam na API e estão documentadas no
[RULES.md](https://github.com/jvctrsz/financial_api/blob/main/RULES.md).

## Funcionalidades

- interface para todos os recursos da API, de salários e lançamentos a cartões,
  categorias e relatórios;
- painel inicial com o saldo do período e os lançamentos recentes;
- layout responsivo, com navegação lateral no desktop e menu "Mais" no celular;
- sessão renovada automaticamente e sincronizada entre abas;
- estados de carregamento, vazio e erro em todas as telas, com "Primeiros passos" para
  quem ainda não cadastrou salário;
- testes de integração e E2E, incluindo verificações de acessibilidade, rodando no CI.

## Stack

- Node.js 24;
- React 19, TypeScript e Vite;
- React Router (rotas lazy);
- SWR para dados e Jotai para sessão;
- Formik e Yup para formulários;
- Tailwind CSS, Headless UI e Heroicons;
- axios e `date-fns`;
- Vitest, Testing Library, MSW e Playwright.

## Configuração

Instale as dependências:

```bash
npm ci
```

Crie `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

Variáveis presentes no exemplo de ambiente:

| Variável | Finalidade |
| --- | --- |
| `VITE_API_URL` | URL base da API; padrão local `http://localhost:3000` |

A origem do front precisa estar em `FRONTEND_URL` na API (aceita várias origens separadas
por vírgula), senão o CORS bloqueia o cookie de refresh.

## Executando localmente

```bash
# desenvolvimento
npm run dev

# build de produção (checagem de tipos + Vite)
npm run build

# servir a saída de dist/
npm run preview
```

## Testes e qualidade

```bash
# testes unitários e de rotas (Vitest + MSW), execução única
npm run test:run

# Vitest em modo watch
npm test

# testes E2E (Playwright, API simulada)
npx playwright install chromium
npm run test:e2e

# lint
npm run lint
```

Nenhum teste precisa de backend, conta ou `.env`. A suíte Vitest atual possui 5 arquivos e
31 testes; a E2E possui 60 cenários em 2 arquivos (rotas e acessibilidade), rodando em
viewport de celular (390 × 844) e desktop (1440 × 900). Detalhes de isolamento e
fixtures em [tests/README.md](./tests/README.md).

O CI (`.github/workflows/playwright.yml`) roda lint, typecheck, Vitest e E2E em cada push
e pull request para `main`.

## Autenticação

- o access token fica só em memória (Jotai), nunca em `localStorage`;
- o refresh token é um cookie `httpOnly` da API, enviado com `withCredentials`;
- um 401 dispara um único refresh e repete a requisição; se falhar, a sessão é encerrada;
- a renovação usa `navigator.locks`, porque a API revoga o refresh token a cada uso e
  duas abas renovando juntas derrubariam uma delas.

## Estrutura

```text
src/
  api/               cliente axios, interceptors e chamadas por recurso
  atoms/             estado de sessão (Jotai)
  components/
    ui/              componentes genéricos (botões, inputs, modais)
    domain/          componentes ligados ao domínio financeiro
    layout/          navegação lateral e menu do usuário
  hooks/             hooks SWR por recurso
  layouts/           layouts autenticado e de login
  pages/             uma pasta por tela, com utils e schemas próprios
  routes/            rotas e proteção de rotas
  types/             tipos compartilhados da API
  utils/             moeda, datas, validação e helpers
tests/
  e2e/               Playwright
  fixtures/          dados artificiais compartilhados entre MSW e Playwright
  mocks/             handlers MSW
```

## Deploy

Vercel, configurada em `vercel.json`: rewrite da SPA para `index.html` e headers de
segurança (CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`). A CSP libera
`connect-src` para qualquer origem `https:`, então a API de produção precisa estar em
HTTPS.

Na Vercel, configure `VITE_API_URL` com a URL da API.

## Processo de desenvolvimento

Antes de implementar mudanças, consulte o [RULES.md](https://github.com/jvctrsz/financial_api/blob/main/RULES.md)
da API, fonte de verdade das regras de negócio. O front não recalcula saldo, período nem
fatura.
