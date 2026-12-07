import { describe, expect, it } from "vitest";
import { getInstallmentSplit } from "../src/pages/InstallmentExpenses/utils/functions";
import { parseMoney, sumMoney } from "../src/utils/currency";

describe("dinheiro", () => {
  it("divide 100 em 3 parcelas como a API", () => {
    expect(getInstallmentSplit("100", "3")).toEqual({ first: 33.34, regular: 33.33 });
    expect(getInstallmentSplit("100,00", "4")).toEqual({ first: 25, regular: 25 });
    expect(getInstallmentSplit("", "3")).toBeUndefined();
    expect(getInstallmentSplit("100", "0")).toBeUndefined();
  });

  it("soma em centavos", () => {
    expect(sumMoney(["0.1", "0.2"])).toBe(0.3);
    expect(sumMoney([125.5, "200.00", "-75.25"])).toBe(250.25);
  });

  it("lê valores digitados em pt-BR", () => {
    expect(parseMoney("1.234,56")).toBe(1234.56);
    expect(parseMoney("12,5")).toBe(12.5);
    expect(parseMoney("12.50")).toBe(12.5);
    expect(parseMoney("abc")).toBeNaN();
  });
});
