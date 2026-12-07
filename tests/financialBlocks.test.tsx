import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MoneyText from "../src/components/domain/MoneyText/MoneyText";
import TransactionRow from "../src/components/domain/TransactionRow/TransactionRow";
import type { Transaction } from "../src/types/api";
import { formatCurrency } from "../src/utils/currency";
import { groupTransactionsByDate, sortTransactionsByDate } from "../src/utils/transactions";

const makeTransaction = (overrides: Partial<Transaction> = {}): Transaction => ({
  id: "transaction-id",
  userId: "user-id",
  categoryId: "category-id",
  cardId: null,
  periodId: null,
  installmentExpenseId: null,
  installmentNumber: null,
  fixedExpenseId: null,
  type: "DEBIT",
  amount: "42.50",
  description: "Compra de teste",
  transactionDate: "2026-09-16",
  billingDate: "2026-09-16",
  paid: true,
  deletedAt: null,
  createdAt: "2026-09-16T12:00:00.000Z",
  category: { id: "category-id", name: "Categoria", parent: null },
  card: null,
  ...overrides,
});

describe("blocos financeiros", () => {
  it("formata valores em real para zero, negativos, centavos e valores grandes", () => {
    expect(formatCurrency(0)).toBe("R$\u00a00,00");
    expect(formatCurrency(-12.5)).toBe("-R$\u00a012,50");
    expect(formatCurrency(123456789.99)).toBe("R$\u00a0123.456.789,99");
  });

  it("ordena lançamentos sem alterar a lista original", () => {
    const transactions = [
      makeTransaction({ id: "old", transactionDate: "2026-09-14" }),
      makeTransaction({ id: "new", transactionDate: "2026-09-16" }),
    ];

    expect(sortTransactionsByDate(transactions).map(({ id }) => id)).toEqual([
      "new",
      "old",
    ]);
    expect(transactions.map(({ id }) => id)).toEqual(["old", "new"]);
  });

  it("agrupa hoje, ontem e datas anteriores sem deslocar o dia civil", () => {
    const groups = groupTransactionsByDate(
      [
        makeTransaction({ id: "today", transactionDate: "2026-09-16" }),
        makeTransaction({ id: "yesterday", transactionDate: "2026-09-15" }),
        makeTransaction({ id: "older", transactionDate: "2026-09-10" }),
      ],
      new Date(2026, 8, 16),
    );

    expect(groups.map(({ label }) => label)).toEqual(["HOJE", "ONTEM", "10 SET"]);
    expect(groups[0]?.transactions[0]?.transactionDate).toBe("2026-09-16");
  });

  it("mostra descrição longa e fallback quando faltam metadados", () => {
    render(
      <TransactionRow
        transaction={makeTransaction({ description: "" })}
        categoryName={undefined}
        cardName={undefined}
      />,
    );

    expect(screen.getByText("Lançamento sem descrição")).toBeVisible();
    expect(screen.getByText((content) => content.includes("42,50"))).toBeVisible();
  });

  it("expõe entrada com sinal e texto visual", () => {
    render(
      <div>
        <span>Entrada</span>
        <MoneyText value="1250" tone="income" sign="plus" />
      </div>,
    );

    expect(screen.getByText("Entrada")).toBeVisible();
    expect(screen.getByText((content) => content.includes("1.250,00"))).toBeVisible();
  });
});
