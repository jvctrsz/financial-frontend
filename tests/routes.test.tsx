import { Provider } from "jotai";
import { SWRConfig } from "swr";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { delay, http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import App from "../src/App";
import { jotaiStore } from "../src/atoms/store";
import { router } from "../src/routes";
import { TEST_API_URL, TEST_TOKEN } from "./constants";
import { apiRequests, server } from "./mocks/server";
import { getMockResponse } from "./mocks/responses";
import { positiveBalance, positivePeriod, transactions, user } from "./fixtures/financial";

const renderRoute = async (path: string) => {
  await act(() => router.navigate(path));
  render(
    <Provider store={jotaiStore}>
      <SWRConfig
        value={{
          provider: () => new Map(),
          shouldRetryOnError: false,
          revalidateOnFocus: false,
        }}
      >
        <App />
      </SWRConfig>
    </Provider>,
  );
};

describe("rotas autenticadas com API simulada", () => {
  it.each([
    { path: "/", title: "Meu mês", content: "Disponível no período" },
    {
      path: "/transacoes",
      title: "Lançamentos",
      content: "Compra comum de teste",
    },
    { path: "/cartoes", title: "Cartões", content: "Cartão Teste A" },
  ])("abre $path pelo bootstrap real", async ({ path, title, content }) => {
    await renderRoute(path);
    const main = within(await screen.findByRole("main"));
    expect(
      (await main.findAllByText(title, { exact: true })).length,
    ).toBeGreaterThan(0);
    expect(
      (await main.findAllByText(content, { exact: true })).length,
    ).toBeGreaterThan(0);
    expect(
      main.queryByText("Houve um erro ao exibir o conteúdo."),
    ).not.toBeInTheDocument();
    expect(router.state.location.pathname).toBe(path);
    expect(apiRequests).toContain(`POST ${TEST_API_URL}/auth/refresh`);
    expect(apiRequests).toContain(`GET ${TEST_API_URL}/users/me`);
  });

  it("mostra erro local quando /cards falha, sem dados ou consulta externa", async () => {
    let failedRequests = 0;
    server.use(
      http.get(`${TEST_API_URL}/cards`, () => {
        failedRequests += 1;
        return HttpResponse.json(
          { message: "Falha controlada de teste" },
          { status: 500 },
        );
      }),
    );
    await renderRoute("/cartoes");
    const main = within(await screen.findByRole("main"));
    expect(
      await main.findByText("Houve um erro ao exibir o conteúdo."),
    ).toBeVisible();
    expect(main.queryByText("Cartão Teste A")).not.toBeInTheDocument();
    expect(failedRequests).toBe(1);
  });

  it("repete uma consulta com falha recuperável sem trocar de página", async () => {
    let attempts = 0;
    server.use(
      http.get(`${TEST_API_URL}/cards`, () => {
        attempts += 1;
        if (attempts === 1) {
          return HttpResponse.json(
            { message: "Falha temporária" },
            { status: 500 },
          );
        }
        return HttpResponse.json(
          getMockResponse("GET", `${TEST_API_URL}/cards`) as Record<
            string,
            unknown
          >,
        );
      }),
    );

    await renderRoute("/cartoes");
    const main = within(await screen.findByRole("main"));
    await userEvent.click(
      await main.findByRole("button", { name: "Tentar novamente" }),
    );

    expect(
      (await main.findAllByText("Cartão Teste A", { exact: true })).length,
    ).toBeGreaterThan(0);
    expect(attempts).toBe(2);
    expect(router.state.location.pathname).toBe("/cartoes");
  });

  it("associa a fatura ao cartão selecionado", async () => {
    const user = userEvent.setup();
    await renderRoute("/cartoes");
    const main = within(await screen.findByRole("main"));

    expect(await main.findByText("Compra parcelada de teste")).toBeVisible();

    await user.click(main.getByRole("button", { name: /Cartão Teste B/ }));

    expect(
      await main.findByText("Compra no cartão secundário de teste"),
    ).toBeVisible();
    expect(
      main.queryByText("Compra parcelada de teste"),
    ).not.toBeInTheDocument();
  });

  it("atualiza o saldo da Home depois de criar uma transação", async () => {
    let created = false;
    server.use(
      http.post(`${TEST_API_URL}/transactions`, () => {
        created = true;
        return HttpResponse.json(transactions[0]);
      }),
      http.get(`${TEST_API_URL}/reports/balance`, () =>
        HttpResponse.json({
          ...positiveBalance,
          available: created ? 1900 : 2000,
        }),
      ),
    );
    const user = userEvent.setup();
    await renderRoute("/");
    const main = within(await screen.findByRole("main"));
    expect(await main.findByText(/2\.000,00/)).toBeVisible();

    await user.click(main.getByRole("button", { name: /Novo lançamento/ }));
    const dialog = within(await screen.findByRole("dialog"));
    await user.type(dialog.getByLabelText(/^Valor/), "100");
    await user.type(dialog.getByLabelText(/^Descrição/), "Mercado");
    await user.click(dialog.getByLabelText(/^Categoria/));
    await user.click(
      await screen.findByRole("option", {
        name: "Grupo de teste / Categoria de teste",
      }),
    );
    await user.click(dialog.getByRole("button", { name: "Salvar" }));

    expect(await main.findByText(/1\.900,00/)).toBeVisible();
    expect(created).toBe(true);
  });

  it("navega da Home para Transações pelo link existente", async () => {
    const user = userEvent.setup();
    await renderRoute("/");
    await user.click(await screen.findByRole("link", { name: "Ver todas" }));
    expect(
      await within(screen.getByRole("main")).findByText(
        "Compra parcelada de teste",
      ),
    ).toBeVisible();
    expect(router.state.location.pathname).toBe("/transacoes");
  });
});

describe("sessão e exclusões", () => {
  it("registra e entra direto na Home", async () => {
    server.use(
      http.post(`${TEST_API_URL}/auth/refresh`, () =>
        HttpResponse.json({ message: "Sem sessão" }, { status: 401 }),
      ),
      http.post(`${TEST_API_URL}/auth/register`, () =>
        HttpResponse.json(user, { status: 201 }),
      ),
      http.post(`${TEST_API_URL}/auth/login`, () =>
        HttpResponse.json({ accessToken: TEST_TOKEN }),
      ),
    );
    const userEv = userEvent.setup();
    await renderRoute("/registrar");

    await userEv.type(await screen.findByLabelText(/^Nome/), "Pessoa");
    await userEv.type(screen.getByLabelText(/^Email/), "pessoa@example.invalid");
    await userEv.type(screen.getByLabelText(/^Senha/), "senha-segura");
    await userEv.type(screen.getByLabelText(/^Confirmar Senha/), "senha-segura");
    await userEv.click(screen.getByRole("button", { name: "Criar conta" }));

    expect(
      await within(await screen.findByRole("main")).findByText("Meu mês"),
    ).toBeVisible();
    expect(router.state.location.pathname).toBe("/");
  });

  it("logout limpa os dados do usuário anterior", async () => {
    server.use(
      http.post(`${TEST_API_URL}/auth/logout`, () => new HttpResponse(null, { status: 204 })),
      http.post(`${TEST_API_URL}/auth/login`, () =>
        HttpResponse.json({ accessToken: TEST_TOKEN }),
      ),
    );
    const userEv = userEvent.setup();
    await renderRoute("/");
    await userEv.click(
      await screen.findByRole("button", { name: /Pessoa de Teste/ }),
    );
    await userEv.click(await screen.findByRole("button", { name: "Sair" }));
    expect(await screen.findByLabelText(/^Email/)).toBeVisible();

    server.use(
      http.get(`${TEST_API_URL}/users/me`, async () => {
        await delay(300);
        return HttpResponse.json({ ...user, name: "Outra Pessoa" });
      }),
    );
    await userEv.type(screen.getByLabelText(/^Email/), "outra@example.invalid");
    await userEv.type(screen.getByLabelText(/^Senha/), "senha-segura");
    await userEv.click(screen.getByRole("button", { name: "Entrar" }));

    await screen.findByRole("main");
    expect(screen.queryByText(/Pessoa de Teste/)).not.toBeInTheDocument();
    expect((await screen.findAllByText(/Outra Pessoa/)).length).toBeGreaterThan(0);
  });

  it("exclui a subcategoria clicada mesmo com nome repetido e mantém o modal se falhar", async () => {
    const deletedIds: string[] = [];
    server.use(
      http.get(`${TEST_API_URL}/categories`, () =>
        HttpResponse.json([
          { id: "root-a", name: "Alimentação", children: [{ id: "child-a", name: "Outros" }] },
          { id: "root-b", name: "Transporte", children: [{ id: "child-b", name: "Outros" }] },
        ]),
      ),
      http.delete(`${TEST_API_URL}/categories/:id`, ({ params }) => {
        deletedIds.push(String(params.id));
        return deletedIds.length === 1
          ? HttpResponse.json({ message: "Falha controlada" }, { status: 400 })
          : new HttpResponse(null, { status: 204 });
      }),
    );
    const userEv = userEvent.setup();
    await renderRoute("/categorias");
    await userEv.click(await screen.findByRole("button", { name: /Transporte/ }));
    await userEv.click(
      await screen.findByRole("button", { name: "Excluir subcategoria Outros" }),
    );

    const dialog = within(await screen.findByRole("dialog"));
    await userEv.type(dialog.getByPlaceholderText("Digite Outros para confirmar"), "Outros");
    await userEv.click(dialog.getByRole("button", { name: "Excluir" }));
    expect(await screen.findByText("Falha controlada")).toBeVisible();
    expect(screen.getByRole("dialog")).toBeVisible();

    await userEv.click(dialog.getByRole("button", { name: "Excluir" }));
    await waitFor(() => expect(deletedIds).toEqual(["child-b", "child-b"]));
  });
});

describe("formulários", () => {
  it("envia gasto fixo com fim como primeiro dia do mês e valor em pt-BR", async () => {
    let body: Record<string, unknown> | undefined;
    server.use(
      http.get(`${TEST_API_URL}/fixed-expenses`, () => HttpResponse.json([])),
      http.post(`${TEST_API_URL}/fixed-expenses`, async ({ request }) => {
        body = (await request.json()) as Record<string, unknown>;
        return HttpResponse.json({}, { status: 201 });
      }),
    );
    const userEv = userEvent.setup();
    await renderRoute("/gastos-fixos");
    await userEv.click(await screen.findByRole("button", { name: /Novo gasto/ }));
    const dialog = within(await screen.findByRole("dialog"));
    await userEv.type(dialog.getByLabelText(/^Nome/), "Aluguel");
    await userEv.type(dialog.getByLabelText(/^Valor/), "1.234,56");
    await userEv.type(dialog.getByLabelText(/^Dia da cobrança/), "17");
    await userEv.click(dialog.getByLabelText(/^Categoria/));
    await userEv.click(
      await screen.findByRole("option", { name: "Grupo de teste / Categoria de teste" }),
    );
    fireEvent.change(dialog.getByLabelText(/^Até quando/), {
      target: { value: "2027-03" },
    });
    await userEv.click(dialog.getByRole("button", { name: "Salvar" }));

    await waitFor(() => expect(body).toBeDefined());
    expect(body).toMatchObject({ amount: 1234.56, endMonth: "2027-03-01", chargeDay: 17 });
  });
});

describe("estados de tela e períodos", () => {
  const noPeriod = () =>
    server.use(
      http.get(`${TEST_API_URL}/reports/balance`, () =>
        HttpResponse.json(
          { statusCode: 404, code: "NO_SALARY_PERIOD", message: "Sem período" },
          { status: 404 },
        ),
      ),
    );

  it.each([
    { path: "/", content: "Primeiros passos" },
    { path: "/transacoes", content: "Nenhum período aberto." },
  ])("conta nova em $path vê onboarding, não erro", async ({ path, content }) => {
    noPeriod();
    await renderRoute(path);
    const main = within(await screen.findByRole("main"));
    expect(await main.findByText(content)).toBeVisible();
    expect(main.queryByText("Houve um erro ao exibir o conteúdo.")).not.toBeInTheDocument();
  });

  it("abre lançamentos e relatório de um período anterior", async () => {
    const previousPeriodId = "00000000-0000-4000-8000-000000000003";
    server.use(
      http.get(`${TEST_API_URL}/transactions`, ({ request }) =>
        new URL(request.url).searchParams.get("periodId") === previousPeriodId
          ? HttpResponse.json([{ ...transactions[0], id: "old", description: "Compra de agosto" }])
          : HttpResponse.json(transactions),
      ),
      http.get(`${TEST_API_URL}/reports/period/${previousPeriodId}`, () =>
        HttpResponse.json({
          ...positivePeriod,
          period: { ...positivePeriod.period, id: previousPeriodId, startedAt: "2026-08-07" },
          totals: { ...positivePeriod.totals, available: 321 },
        }),
      ),
    );
    const userEv = userEvent.setup();
    await renderRoute("/transacoes");
    const main = within(await screen.findByRole("main"));
    await userEv.click(await main.findByLabelText(/^Período/));
    await userEv.click(await screen.findByRole("option", { name: /07\/08\/2026/ }));
    expect(await main.findByText("Compra de agosto")).toBeVisible();

    await act(() => router.navigate("/relatorios"));
    const reports = within(await screen.findByRole("main"));
    expect(await reports.findByText(/2.000,00/)).toBeVisible();
    const periodButton = reports.getByRole("button", { name: /^Período:/ });
    await userEv.click(periodButton);
    await userEv.click(await screen.findByRole("option", { name: /07\/08\/2026/ }));
    expect(await reports.findByText(/321,00/)).toBeVisible();
  });

  it("avisa quando não há subcategoria e libera excluir ocorrência de gasto fixo", async () => {
    server.use(http.get(`${TEST_API_URL}/categories`, () => HttpResponse.json([])));
    const userEv = userEvent.setup();
    await renderRoute("/transacoes");
    const main = within(await screen.findByRole("main"));
    expect(await main.findByText("Despesa fixa paga de teste")).toBeVisible();
    expect(main.getAllByRole("button", { name: "Remover transação" })).toHaveLength(4);

    await userEv.click(main.getByRole("button", { name: /Novo lançamento/ }));
    const dialog = within(await screen.findByRole("dialog"));
    expect(await dialog.findByText("Nenhuma subcategoria cadastrada.", { exact: false })).toBeVisible();
  });
});
