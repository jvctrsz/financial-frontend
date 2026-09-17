import { test as base, expect } from "@playwright/test";
import { TEST_API_URL, TEST_ORIGIN, TEST_TOKEN } from "../constants";
import { getMockResponse } from "../mocks/responses";

interface TestFixtures {
  apiRequests: string[];
}

export const test = base.extend<TestFixtures>({
  apiRequests: [async ({ page, context }, use) => {
    const apiRequests: string[] = [];
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) failures.push(message.text());
    });
    page.on("requestfailed", (request) => failures.push(`Falha de rede: ${request.url()}`));
    await page.clock.setFixedTime(new Date("2026-09-15T16:00:00-04:00"));
    await context.route("**/*", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (request.url().startsWith(`${TEST_API_URL}/`)) {
        apiRequests.push(`${request.method()} ${request.url()}`);
        try {
          if (!url.pathname.endsWith("/auth/refresh")) {
            expect(request.headers().authorization).toBe(`Bearer ${TEST_TOKEN}`);
          }
          await route.fulfill({ json: getMockResponse(request.method(), request.url()) });
        } catch (error) {
          failures.push(String(error));
          await route.abort();
        }
        return;
      }
      // Só arquivos da aplicação local passam; nenhuma API ou origem externa.
      if (url.origin === TEST_ORIGIN && request.method() === "GET" && !["fetch", "xhr"].includes(request.resourceType())) {
        await route.continue();
        return;
      }
      failures.push(`Requisição fora da simulação: ${request.method()} ${request.url()}`);
      await route.abort();
    });
    await use(apiRequests);
    expect(failures, "Erros de renderização, console ou rede").toEqual([]);
  }, { auto: true }],
});

export { expect } from "@playwright/test";
