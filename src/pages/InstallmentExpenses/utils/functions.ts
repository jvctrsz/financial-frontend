export const getCalculatedInstallmentAmount = (
  totalAmount: string,
  totalInstallments: string,
) => {
  const parsedTotalAmount = Number(totalAmount);
  const parsedTotalInstallments = Number(totalInstallments);

  if (parsedTotalAmount <= 0 || parsedTotalInstallments <= 0) return "";

  return String(parsedTotalAmount / parsedTotalInstallments);
};
