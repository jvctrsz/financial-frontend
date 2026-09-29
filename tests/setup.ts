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

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
beforeEach(() => {
  apiRequests.length = 0;
  apiFailures.length = 0;
  jotaiStore.set(accessTokenAtom, null);
  jotaiStore.set(authStatusAtom, "loading");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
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
