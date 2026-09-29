import { Provider } from "jotai";
import { SWRConfig } from "swr";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import App from "../src/App";
import { jotaiStore } from "../src/atoms/store";
import { router } from "../src/routes";
import { TEST_API_URL } from "./constants";
import { apiRequests, server } from "./mocks/server";
import { getMockResponse } from "./mocks/responses";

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
    expect(apiRequests).toContain(`GET ${TEST_API_URL}/cards`);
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
