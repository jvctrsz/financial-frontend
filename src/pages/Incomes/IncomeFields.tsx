import { useFormikContext } from "formik";
import { Input, Toggle } from "@/components/ui";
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
        inputMode="decimal"
        placeholder="Ex: 850,00"
        value={values.amount}
        onChange={handleChange}
        error={touched.amount ? errors.amount : undefined}
      />
      <Input
        name="month"
        label="Mês"
        type="month"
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
        <Toggle
          checked={values.includeInBalance}
          onChange={(checked) => setFieldValue("includeInBalance", checked)}
          label="Incluir no cálculo de saldo"
        />
      </div>
    </div>
  );
};

export default IncomeFields;
