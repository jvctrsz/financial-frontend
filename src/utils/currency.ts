const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatCurrency = (value: number | string) => {
  return currencyFormatter.format(Number(value));
};

// Aceita o que a pessoa digita em pt-BR ("1.234,56", "1234,56") e o formato da API ("1234.56").
export const parseMoney = (value: number | string) => {
  if (typeof value === "number") return value;

  const normalized = value.trim();
  return Number(
    normalized.includes(",")
      ? normalized.replaceAll(".", "").replace(",", ".")
      : normalized,
  );
};

export const toCents = (value: number | string) =>
  Math.round(parseMoney(value) * 100);

export const fromCents = (cents: number) => cents / 100;

// Soma em centavos inteiros, como a API, para não acumular erro de ponto flutuante.
export const sumMoney = (values: (number | string)[]) =>
  fromCents(values.reduce<number>((total, value) => total + toCents(value), 0));
