import {
  NoCardHint,
  NoSubcategoryHint,
} from "@/components/domain/PrerequisiteHint/PrerequisiteHint";
import { Switch } from "@headlessui/react";
import { useFormikContext } from "formik";
import { Input, Select } from "@/components/ui";
import { useCardOptions } from "@/hooks/useCardOptions";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { TRANSACTION_TYPE_OPTIONS } from "@/pages/Transactions/utils/functions";
import { cn } from "@/utils/cn";
import { type FixedExpenseFormValues } from "./types";

const FixedExpenseFields = () => {
  const { options: categoryOptions, isLoading: isCategoriesLoading } =
    useCategoryOptions();
  const { options: cardOptions, isLoading: isCardsLoading } = useCardOptions();
  const { values, errors, touched, handleChange, setFieldValue } =
    useFormikContext<FixedExpenseFormValues>();

  const isCredit = values.paymentMethod === "CREDIT";

  const handlePaymentMethodChange = (paymentMethod: string) => {
    setFieldValue("paymentMethod", paymentMethod);
    if (paymentMethod !== "CREDIT") setFieldValue("cardId", "");
  };

  return (
    <div className="flex flex-col gap-4">
      <Input
        name="name"
        label="Nome"
        placeholder="Ex: Aluguel"
        value={values.name}
        onChange={handleChange}
        error={touched.name ? errors.name : undefined}
      />
      <Input
        name="amount"
        label="Valor"
        inputMode="decimal"
        placeholder="Ex: 1200"
        value={values.amount}
        onChange={handleChange}
        error={touched.amount ? errors.amount : undefined}
      />
      <Input
        name="chargeDay"
        label="Dia da cobrança"
        type="number"
        min={1}
        max={31}
        step="1"
        placeholder="Ex: 10"
        value={values.chargeDay}
        onChange={handleChange}
        error={touched.chargeDay ? errors.chargeDay : undefined}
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
        emptyMessage={<NoSubcategoryHint />}
        disabled={isCategoriesLoading}
        error={touched.categoryId ? errors.categoryId : undefined}
      />
      <Select
        name="paymentMethod"
        label="Forma de pagamento"
        value={values.paymentMethod}
        onChange={handlePaymentMethodChange}
        options={TRANSACTION_TYPE_OPTIONS}
        error={touched.paymentMethod ? errors.paymentMethod : undefined}
      />
      {isCredit && (
        <div className="flex flex-col gap-1">
          <Select
            name="cardId"
            label="Cartão"
            value={values.cardId}
            onChange={(value) => setFieldValue("cardId", value)}
            options={cardOptions}
          emptyMessage={<NoCardHint />}
            placeholder={isCardsLoading ? "Carregando cartões" : "Selecione"}
            disabled={isCardsLoading}
            error={touched.cardId ? errors.cardId : undefined}
          />
          <span className="text-xs text-app-text-secondary">
            Se não selecionar, seu cartão padrão será usado.
          </span>
        </div>
      )}
      <Input
        name="endMonth"
        label="Até quando"
        type="month"
        value={values.endMonth}
        onChange={handleChange}
        error={touched.endMonth ? errors.endMonth : undefined}
      />
      <div className="flex items-center justify-between gap-3 rounded-xl border border-app-border bg-surface p-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-app-text">
            Lançar no período atual
          </span>
          <span className="text-xs text-app-text-secondary">
            Cria a primeira transação junto com o cadastro.
          </span>
        </div>
        <Switch
          checked={values.startInCurrentPeriod}
          onChange={(checked) => setFieldValue("startInCurrentPeriod", checked)}
          className={cn(
            "relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors",
            values.startInCurrentPeriod ? "bg-primary" : "bg-app-border",
          )}
        >
          <span className="sr-only">Lançar no período atual</span>
          <span
            className={cn(
              "inline-block size-5 translate-y-0.5 rounded-full bg-surface transition-transform",
              values.startInCurrentPeriod ? "translate-x-5" : "translate-x-0.5",
            )}
          />
        </Switch>
      </div>
    </div>
  );
};

export default FixedExpenseFields;
