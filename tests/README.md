# Testes do front-end

Requer Node 24 e as dependências do lockfile. Não é necessário backend, conta, cookie real ou arquivo `.env`.

```sh
npm ci
npx playwright install chromium
npm run test:run
npm run test:e2e
```

Em Linux/CI sem bibliotecas de navegador, usar `npx playwright install --with-deps chromium` na preparação do ambiente.

- `npm test`: Vitest em modo watch.
- `npm run test:run`: checagem TypeScript dos testes/configurações e execução única das integrações.
- `npm run test:e2e`: Chromium em 390 × 844 (toque) e 1440 × 900. O Playwright inicia e encerra o Vite de teste em `127.0.0.1:4174`; a porta precisa estar livre.
- `npm run lint` e `npm run build`: verificações existentes, também obrigatórias ao alterar o produto.

`test:e2e` seleciona explicitamente `tests/e2e/playwright.config.ts`. O scaffold padrão em `playwright.config.ts`, `e2e/example.spec.ts` e `.github/workflows/playwright.yml`, criado em paralelo durante esta etapa, foi preservado e não é usado por esse comando. Para executar esta suíte no CI, usar `npm run test:e2e` (o workflow do scaffold chama a configuração padrão e não foi alterado aqui).

## Escopo da Etapa 1

`routes.test.tsx` exercita App, rotas lazy, bootstrap de autenticação, interceptors, SWR e páginas reais. Cobre `/`, `/transacoes`, `/cartoes`, navegação Home → Transações e uma falha HTTP 500 de cartões. Testing Library e user-event verificam o conteúdo e a interação; não há snapshots de classes CSS.

Os oito cenários E2E são as três aberturas diretas e um fluxo de navegação, repetidos nos dois viewports. Os títulos atuais são textos em `div`, portanto os testes os procuram dentro de `main`; a migração para headings pertence às etapas visuais. Os testes também esperam dados carregados para não confundir shell ou loading com uma página funcional.

## Isolamento e falhas

- Vitest usa MSW com `onUnhandledRequest: "error"`; endpoints ou parâmetros inesperados e tokens ausentes também reprovam o teste, mesmo que o app renderize um estado de erro.
- Playwright intercepta a API com `context.route`; só documentos/assets do servidor local podem sair da interceptação. Requisições externas, chamadas de API não mapeadas, falhas de rede, erros de página e console error/warning reprovam os smoke tests.
- `envDir: false` e a definição explícita de `VITE_API_URL` nos dois ambientes impedem que `.env` ou uma URL de produção seja usada. O servidor de teste não reutiliza um servidor já aberto.
- O refresh simulado retorna um token artificial. Os testes exigem seu uso nas chamadas protegidas; não pulam AuthBootstrap nem alteram código de autenticação. Vitest começa cada caso com sessão em estado loading; Playwright usa um contexto novo por teste.
- A configuração SWR de integração fornece cache novo por teste e desliga retry/foco apenas nesse ambiente, tornando a falha controlada verificável sem reconsultas. O navegador executa a configuração normal da aplicação.
- As fixtures são artificiais, tipadas e compartilhadas entre MSW/Playwright. Foram derivadas da linha de base, mas não importam `.agents/`: um checkout limpo não depende dos artefatos locais ignorados.
- O relógio E2E fica fixo em 15/09/2026, locale `pt-BR`, timezone `America/Cuiaba`.

Nenhum teste desta etapa realiza mutações financeiras. Testes de criação/exclusão, regressão monetária completa, acessibilidade e comparação visual serão adicionados nas etapas previstas no TODO.

## Evidências locais

Traces e screenshots de falhas ficam em `test-results/`, ignorado pelo Git. `playwright-report/` e `coverage/` também estão ignorados. A linha de base anterior permanece em `.agents/redesign/baseline/`.

Para inspecionar um trace: `npx playwright show-trace test-results/<cenario>/trace.zip`.

Referências usadas na configuração: [MSW com Vitest](https://vitest.dev/guide/mocking/requests), [interceptação no Playwright](https://playwright.dev/docs/mock) e [servidor local do Playwright](https://playwright.dev/docs/test-webserver).
