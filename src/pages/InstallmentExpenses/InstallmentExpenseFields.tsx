import { type ChangeEvent } from "react";
import { useFormikContext } from "formik";
import { Input, Select } from "@/components/ui";
import { type SelectOption } from "@/components/ui/Select";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { type InstallmentExpenseFormValues } from "./types";
import { getCalculatedInstallmentAmount } from "./utils/functions";

const InstallmentExpenseFields = () => {
  const { options: categoryOptions, isLoading: isCategoriesLoading } =
    useCategoryOptions();
  const { data: cards = [], isLoading: isCardsLoading } = useCards();
  const { values, errors, touched, handleChange, setFieldValue } =
    useFormikContext<InstallmentExpenseFormValues>();

  const cardOptions: SelectOption[] = [
    { value: "", label: "Sem cartão" },
    ...cards.map((card) => ({ value: card.id, label: card.name })),
  ];

  const handleTotalAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const totalAmount = event.target.value;
    setFieldValue("totalAmount", totalAmount);
    setFieldValue(
      "installmentAmount",
      getCalculatedInstallmentAmount(totalAmount, values.totalInstallments),
    );
  };

  const handleTotalInstallmentsChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const totalInstallments = event.target.value;
    setFieldValue("totalInstallments", totalInstallments);
    setFieldValue(
      "installmentAmount",
      getCalculatedInstallmentAmount(values.totalAmount, totalInstallments),
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <Input
        name="description"
        label="Descrição"
        placeholder="Ex: Notebook Dell"
        value={values.description}
        onChange={handleChange}
        error={touched.description ? errors.description : undefined}
      />
      <Input
        name="totalAmount"
        label="Valor total"
        type="number"
        min={0}
        step="0.01"
        placeholder="Ex: 1200"
        value={values.totalAmount}
        onChange={handleTotalAmountChange}
        error={touched.totalAmount ? errors.totalAmount : undefined}
      />
      <Input
        name="totalInstallments"
        label="Total de parcelas"
        type="number"
        min={1}
        step="1"
        placeholder="Ex: 6"
        value={values.totalInstallments}
        onChange={handleTotalInstallmentsChange}
        error={touched.totalInstallments ? errors.totalInstallments : undefined}
      />
      <Input
        name="installmentAmount"
        label="Valor da parcela"
        type="number"
        min={0}
        step="any"
        placeholder="Ex: 200"
        value={values.installmentAmount}
        disabled
        error={touched.installmentAmount ? errors.installmentAmount : undefined}
      />
      <Select
        name="categoryId"
        label="Categoria"
        value={values.categoryId}
        onChange={(value) => setFieldValue("categoryId", value)}
        options={categoryOptions}
        placeholder={
          isCategoriesLoading ? "Carregando categorias" : "Selecione"
        }
        disabled={isCategoriesLoading}
        error={touched.categoryId ? errors.categoryId : undefined}
      />
      <Select
        name="cardId"
        label="Cartão"
        value={values.cardId}
        onChange={(value) => setFieldValue("cardId", value)}
        options={cardOptions}
        placeholder={isCardsLoading ? "Carregando cartões" : "Selecione"}
        disabled={isCardsLoading}
        error={touched.cardId ? errors.cardId : undefined}
      />
    </div>
  );
};

export default InstallmentExpenseFields;
