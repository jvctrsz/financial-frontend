import { fromCents, toCents } from "@/utils/currency";

// Mesma regra da API: parcelas iguais em centavos e o resto vai na 1ª.
export const getInstallmentSplit = (
  totalAmount: string,
  totalInstallments: string,
) => {
  const totalCents = toCents(totalAmount);
  const count = Number(totalInstallments);

  if (!(totalCents > 0) || !Number.isInteger(count) || count < 1) {
    return undefined;
  }

  const regularCents = Math.floor(totalCents / count);

  return {
    first: fromCents(totalCents - regularCents * (count - 1)),
    regular: fromCents(regularCents),
  };
};
