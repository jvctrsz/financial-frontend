import { type ChangeEvent } from "react";
import { useFormikContext } from "formik";
import { Input, Select } from "@/components/ui";
import { type SelectOption } from "@/components/ui/Select";
import { useCardOptions } from "@/hooks/useCardOptions";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { type InstallmentExpenseFormValues } from "./types";
import { getCalculatedInstallmentAmount } from "./utils/functions";

const PAYMENT_METHOD_OPTIONS: SelectOption[] = [
  { value: "CREDIT_CARD", label: "Cartão de crédito" },
  { value: "BOLETO", label: "Boleto" },
];

const InstallmentExpenseFields = () => {
  const { options: categoryOptions, isLoading: isCategoriesLoading } =
    useCategoryOptions();
  const { options: cardOptions, isLoading: isCardsLoading } = useCardOptions();
  const { values, errors, touched, handleChange, setFieldValue } =
    useFormikContext<InstallmentExpenseFormValues>();

  const isCreditCard = values.paymentMethod === "CREDIT_CARD";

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
        name="purchaseDate"
        label="Data da compra"
        type="date"
        value={values.purchaseDate}
        onChange={handleChange}
        error={touched.purchaseDate ? errors.purchaseDate : undefined}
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
        name="paymentMethod"
        label="Forma de pagamento"
        value={values.paymentMethod}
        onChange={(value) => {
          setFieldValue("paymentMethod", value);
          setFieldValue("cardId", "");
        }}
        options={PAYMENT_METHOD_OPTIONS}
        placeholder="Selecione"
        error={touched.paymentMethod ? errors.paymentMethod : undefined}
      />
      {isCreditCard && (
        <div className="flex flex-col gap-1">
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
          <span className="text-xs text-app-text-secondary">
            Se não selecionar, seu cartão padrão será usado.
          </span>
        </div>
      )}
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
      <p className="text-xs text-app-text-secondary">
        Todas as parcelas serão reconstruídas a partir da data real da compra,
        inclusive para compras retroativas.
      </p>
    </div>
  );
};

export default InstallmentExpenseFields;
