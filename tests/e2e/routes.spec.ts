import { test, expect } from "./test";
import { TEST_API_URL } from "../constants";

for (const route of [
  { path: "/", title: "Meu mês", content: "Disponível no período" },
  {
    path: "/transacoes",
    title: "Lançamentos",
    content: "Compra parcelada de teste",
  },
  { path: "/cartoes", title: "Cartões", content: "Cartão Teste A" },
]) {
  test(`abre ${route.path} com autenticação e dados simulados`, async ({
    page,
    apiRequests,
  }) => {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    const main = page.getByRole("main");
    await expect(
      main.getByText(route.title, { exact: true }).first(),
    ).toBeVisible();
    await expect(main.getByText(route.content, { exact: true }).first()).toBeVisible();
    await expect(
      main.getByText("Houve um erro ao exibir o conteúdo."),
    ).toHaveCount(0);
    await expect(page).toHaveURL(route.path);
    expect(apiRequests).toContain(`POST ${TEST_API_URL}/auth/refresh`);
    expect(apiRequests).toContain(`GET ${TEST_API_URL}/users/me`);
    expect(apiRequests).toContain(`GET ${TEST_API_URL}/cards`);
  });
}

test("navega entre as três rotas pelos links da Home", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ver todas", exact: true }).click();
  await expect(page).toHaveURL("/transacoes");
  await expect(
    page.getByText("Compra parcelada de teste", { exact: true }),
  ).toBeVisible();
  await page.goBack();
  const cardsLink =
    (page.viewportSize()?.width ?? 0) >= 1024
      ? page.getByRole("link", { name: "Cartões", exact: true }).first()
      : page.locator("nav.bottom-nav").getByRole("link", {
          name: "Cartões",
          exact: true,
        });
  await cardsLink.click();
  await expect(page).toHaveURL("/cartoes");
  await expect(page.getByRole("button", { name: "Novo cartão" })).toBeVisible();
});

test("exibe a navegação principal e abre o menu Mais", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("navigation", { name: "Navegação principal" }).first(),
  ).toBeVisible();
  if ((page.viewportSize()?.width ?? 0) >= 1024) {
    await expect(page.getByRole("link", { name: "Categorias" })).toBeVisible();
    return;
  }
  await page.getByRole("button", { name: "Mais" }).click();
  const morePanel = page.getByRole("navigation", { name: "Outras áreas" });
  await expect(
    morePanel.getByRole("link", { name: "Categorias" }),
  ).toBeVisible();
  await expect(
    morePanel.getByRole("link", { name: "Relatórios" }),
  ).toBeVisible();
  await expect(morePanel.getByRole("link", { name: "Perfil" })).toBeVisible();
});
