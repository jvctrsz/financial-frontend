import { Switch } from "@headlessui/react";
import { useFormikContext } from "formik";
import { Input } from "@/components/ui";
import { cn } from "@/utils/cn";
import { type IncomeFormValues } from "./types";

const IncomeFields = () => {
  const { values, errors, touched, handleChange, setFieldValue } =
    useFormikContext<IncomeFormValues>();

  return (
    <div className="flex flex-col gap-4">
      <Input
        name="description"
        label="Descrição"
        placeholder="Ex: Freelance"
        value={values.description}
        onChange={handleChange}
        error={touched.description ? errors.description : undefined}
      />
      <Input
        name="amount"
        label="Valor"
        type="number"
        min={0}
        step="0.01"
        placeholder="Ex: 850.00"
        value={values.amount}
        onChange={handleChange}
        error={touched.amount ? errors.amount : undefined}
      />
      <Input
        name="month"
        label="Mês"
        type="date"
        value={values.month}
        onChange={handleChange}
        error={touched.month ? errors.month : undefined}
      />
      <div className="flex items-center justify-between gap-3 rounded-xl border border-app-border bg-surface p-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-app-text">
            Incluir no cálculo de saldo
          </span>
          <span className="text-xs text-app-text-secondary">
            Quando ativo, esta entrada compõe o saldo disponível.
          </span>
        </div>
        <Switch
          checked={values.includeInBalance}
          onChange={(checked) => setFieldValue("includeInBalance", checked)}
          className={cn(
            "relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors",
            values.includeInBalance ? "bg-primary" : "bg-app-border",
          )}
        >
          <span className="sr-only">Incluir no cálculo de saldo</span>
          <span
            className={cn(
              "inline-block size-5 translate-y-0.5 rounded-full bg-surface shadow-card transition-transform",
              values.includeInBalance ? "translate-x-5" : "translate-x-0.5",
            )}
          />
        </Switch>
      </div>
    </div>
  );
};

export default IncomeFields;
