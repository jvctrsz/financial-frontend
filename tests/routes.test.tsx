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
    { path: "/", title: "Meu mês", content: "Disponível neste período" },
    {
      path: "/transacoes",
      title: "Lançamentos",
      content: "Compra comum de teste",
    },
    { path: "/cartoes", title: "Cartões", content: "Cartão Teste A" },
  ])("abre $path pelo bootstrap real", async ({ path, title, content }) => {
    await renderRoute(path);
    const main = within(await screen.findByRole("main"));
    // Os títulos atuais são divs; a migração semântica pertence às etapas visuais.
    expect(
      (await main.findAllByText(title, { exact: true })).length,
    ).toBeGreaterThan(0);
    expect(await main.findByText(content, { exact: true })).toBeVisible();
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
