import "@testing-library/jest-dom/vitest";
import { cleanup, configure } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, beforeEach, expect, vi } from "vitest";
import { accessTokenAtom, authStatusAtom } from "../src/atoms/auth";
import { jotaiStore } from "../src/atoms/store";
import { apiFailures, apiRequests, server } from "./mocks/server";

import "../src/pages/Home/HomePage";
import "../src/pages/Transactions/TransactionsPage";
import "../src/pages/Cards/CardsPage";

configure({ asyncUtilTimeout: 5000 });

// jsdom não implementa estas APIs; HeadlessUI (Listbox) e react-hot-toast usam.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }) as unknown as MediaQueryList;

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeEach(() => {
  apiRequests.length = 0;
  apiFailures.length = 0;
  // Fixtures são de setembro/2026; sem data fixa as telas pedem o mês real.
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-09-15T16:00:00-04:00"));
  jotaiStore.set(accessTokenAtom, null);
  jotaiStore.set(authStatusAtom, "loading");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  server.resetHandlers();
  try {
    expect(apiFailures).toEqual([]);
    expect(console.error).not.toHaveBeenCalled();
    expect(console.warn).not.toHaveBeenCalled();
  } finally {
    vi.restoreAllMocks();
  }
});
afterAll(() => server.close());
