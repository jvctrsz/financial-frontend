import { useFormikContext } from "formik";
import { Input, Select } from "@/components/ui";
import { type SelectOption } from "@/components/ui/Select";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { type TransactionFormValues } from "./types";

const TRANSACTION_TYPE_OPTIONS: SelectOption[] = [
  { value: "DEBIT", label: "Débito" },
  { value: "CREDIT", label: "Crédito" },
  { value: "PIX", label: "PIX" },
];

const TransactionFields = () => {
  const { options: categoryOptions, isLoading: isCategoriesLoading } =
    useCategoryOptions();
  const { data: cards = [], isLoading: isCardsLoading } = useCards();
  const { values, errors, touched, handleChange, setFieldValue } =
    useFormikContext<TransactionFormValues>();

  const cardOptions: SelectOption[] = [
    { value: "", label: "Sem cartão" },
    ...cards.map((card) => ({ value: card.id, label: card.name })),
  ];

  const handleTypeChange = (type: string) => {
    setFieldValue("type", type);
    if (type !== "CREDIT") setFieldValue("cardId", "");
  };

  return (
    <div className="flex flex-col gap-4">
      <Select
        name="type"
        label="Tipo"
        value={values.type}
        onChange={handleTypeChange}
        options={TRANSACTION_TYPE_OPTIONS}
        error={touched.type ? errors.type : undefined}
      />
      <Input
        name="amount"
        label="Valor"
        type="number"
        min={0}
        step="0.01"
        placeholder="Ex: 120.50"
        value={values.amount}
        onChange={handleChange}
        error={touched.amount ? errors.amount : undefined}
      />
      <Input
        name="description"
        label="Descrição"
        placeholder="Ex: Mercado"
        value={values.description}
        onChange={handleChange}
        error={touched.description ? errors.description : undefined}
      />
      <Input
        name="transactionDate"
        label="Data"
        type="date"
        value={values.transactionDate}
        onChange={handleChange}
        error={touched.transactionDate ? errors.transactionDate : undefined}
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
      {values.type === "CREDIT" && (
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
      )}
    </div>
  );
};

export default TransactionFields;
