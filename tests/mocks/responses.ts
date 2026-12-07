import { billing, cards, categories, emptyBilling, positiveBalance, positivePeriod, salaries, transactions, user } from "../fixtures/financial";
import { TEST_API_URL, TEST_TOKEN } from "../constants";

// Chaves completas: um parâmetro ou método inesperado não recebe sucesso falso.
const responses: Record<string, unknown> = {
  [`POST ${TEST_API_URL}/auth/refresh`]: { accessToken: TEST_TOKEN },
  [`GET ${TEST_API_URL}/users/me`]: user,
  [`GET ${TEST_API_URL}/cards`]: cards,
  [`GET ${TEST_API_URL}/categories`]: categories,
  [`GET ${TEST_API_URL}/reports/balance`]: positiveBalance,
  [`GET ${TEST_API_URL}/salaries`]: salaries,
  [`GET ${TEST_API_URL}/transactions?periodId=${positiveBalance.periodId}`]: transactions,
  [`GET ${TEST_API_URL}/reports/period/${positiveBalance.periodId}`]: positivePeriod,
  [`GET ${TEST_API_URL}/reports/billing?month=2026-09`]: billing,
  [`GET ${TEST_API_URL}/reports/billing?month=2026-10`]: emptyBilling,
};

export const getMockResponse = (method: string, url: string) => {
  const key = `${method} ${url}`;
  if (!(key in responses)) throw new Error(`Requisição não simulada: ${key}`);
  return structuredClone(responses[key]);
};
