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
        const interactiveTargets = [
          ...document.querySelectorAll(
            "button, input, select, textarea, nav a",
          ),
        ]
          .filter((element) => {
            const style = window.getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return (
              style.display !== "none" &&
              style.visibility !== "hidden" &&
              rect.width > 0 &&
              rect.height > 0
            );
          })
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName,
              name: element.textContent?.trim() || element.getAttribute("aria-label"),
              width: rect.width,
              height: rect.height,
            };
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
            window.innerWidth,
          interactiveTargets,
        };
      });

      expect(audit.mainCount).toBe(1);
      expect(audit.headingCount).toBe(1);
      expect(audit.namedButtons).toBe(true);
      expect(audit.labelledFields).toBe(true);
      expect(audit.activeNavigation).toBeGreaterThan(0);
      expect(audit.hasHorizontalOverflow).toBe(false);
      expect(
        audit.interactiveTargets.filter(
          ({ width, height }) => width < 44 || height < 44,
        ),
      ).toEqual([]);

      const firstButton = page.locator("button:visible").first();
      await firstButton.focus();
      await expect(firstButton).toBeFocused();
      await expect
        .poll(() => firstButton.evaluate((button) => getComputedStyle(button).outlineStyle))
        .not.toBe("none");
    });
  }

  test("modal de novo lançamento mantém foco e fecha com Escape", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Meu mês", level: 1 })).toBeVisible();
    const createButton = page.getByRole("button", { name: "Novo lançamento" });
    await expect(createButton).toBeVisible();
    await createButton.click();
    const dialogTitle = page.getByText("Nova transação", { exact: true });
    await expect(dialogTitle).toBeVisible();
    await page.keyboard.press("Tab");
    await expect
      .poll(() =>
        page.evaluate(
          () => document.activeElement?.closest('[role="dialog"]') !== null,
        ),
      )
      .toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialogTitle).toBeHidden();
    await expect(createButton).toBeFocused();
  });

  test("seleÃ§Ã£o de cartÃ£o Ã© operÃ¡vel por teclado e anuncia o estado", async ({
    page,
  }) => {
    await page.goto("/cartoes");
    const secondaryCard = page.getByRole("button").filter({ hasText: "Teste B" });

    await secondaryCard.focus();
    await page.keyboard.press("Enter");
    await expect(secondaryCard).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByText(/Compra no cart.*secund.*teste/),
    ).toBeVisible();
  });

  test("mantÃ©m reflow e conteÃºdo acessÃ­vel com zoom de 200%", async ({
    page,
  }) => {
    const originalViewport = page.viewportSize();
    test.skip(
      !originalViewport || originalViewport.width !== 390,
      "A matriz de zoom Ã© auditada no viewport mÃ³vel de referÃªncia.",
    );
    await page.goto("/transacoes");
    const viewport = originalViewport;
    if (!viewport) throw new Error("Viewport do teste nÃ£o configurado.");
    await page.setViewportSize({
      width: Math.floor(viewport.width / 2),
      height: Math.floor(viewport.height / 2),
    });

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      )
      .toBe(true);
    await expect(page.getByRole("button").filter({ hasText: "Novo" })).toBeVisible();
  });

  test("permite trocar a aba de relatÃ³rios por teclado", async ({ page }) => {
    await page.goto("/relatorios");
    const tabs = page.getByRole("tab");
    await expect(tabs).toHaveCount(2);

    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toBeVisible();
  });
});
