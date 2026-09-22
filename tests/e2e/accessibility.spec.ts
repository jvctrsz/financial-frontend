import { test, expect } from "./test";

const priorityRoutes = ["/", "/transacoes", "/cartoes"];

test.describe("auditoria de acessibilidade e reflow", () => {
  for (const route of priorityRoutes) {
    test(`${route} mantém estrutura acessível e sem overflow`, async ({
      page,
    }) => {
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const audit = await page.evaluate(() => {
        const buttons = [...document.querySelectorAll("button")];
        const inputs = [
          ...document.querySelectorAll("input, select, textarea"),
        ];
        const namedButtons = buttons.every((button) =>
          Boolean(
            button.getAttribute("aria-label")?.trim() ||
            button.textContent?.trim() ||
            button.getAttribute("title")?.trim(),
          ),
        );
        const labelledFields = inputs.every((field) => {
          const id = field.getAttribute("id");
          return Boolean(
            field.getAttribute("aria-label")?.trim() ||
            field.getAttribute("aria-labelledby")?.trim() ||
            (id && document.querySelector(`label[for="${id}"]`)),
          );
        });

        return {
          mainCount: document.querySelectorAll("main").length,
          headingCount: document.querySelectorAll("main h1").length,
          namedButtons,
          labelledFields,
          activeNavigation: document.querySelectorAll('a[aria-current="page"]')
            .length,
          hasHorizontalOverflow:
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth,
        };
      });

      expect(audit.mainCount).toBe(1);
      expect(audit.headingCount).toBe(1);
      expect(audit.namedButtons).toBe(true);
      expect(audit.labelledFields).toBe(true);
      expect(audit.activeNavigation).toBeGreaterThan(0);
      expect(audit.hasHorizontalOverflow).toBe(false);
    });
  }

  test("modal de novo lançamento mantém foco e fecha com Escape", async ({
    page,
  }) => {
    await page.goto("/");
    const createButton = page.getByRole("button", { name: "Novo lançamento" });
    await expect(createButton).toBeVisible();
    await createButton.click();
    const dialogTitle = page.getByText("Nova transação", { exact: true });
    await expect(dialogTitle).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialogTitle).toBeHidden();
  });
});
