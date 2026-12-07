import { useFormikContext } from "formik";
import { Input, Toggle } from "@/components/ui";
import { type AsideExpenseFormValues } from "./types";

const AsideExpenseFields = () => {
  const { values, errors, touched, handleChange, setFieldValue } =
    useFormikContext<AsideExpenseFormValues>();

  const handleRecurrentChange = (recurrent: boolean) => {
    setFieldValue("recurrent", recurrent);
    if (!recurrent) setFieldValue("endMonth", "");
  };

  return (
    <div className="flex flex-col gap-4">
      <Input
        name="description"
        label="Descrição"
        placeholder="Ex: Reserva de emergência"
        value={values.description}
        onChange={handleChange}
        error={touched.description ? errors.description : undefined}
      />
      <Input
        name="amount"
        label="Valor"
        inputMode="decimal"
        placeholder="Ex: 500,00"
        value={values.amount}
        onChange={handleChange}
        error={touched.amount ? errors.amount : undefined}
      />
      <Input
        name="startMonth"
        label="Início"
        type="month"
        value={values.startMonth}
        onChange={handleChange}
        error={touched.startMonth ? errors.startMonth : undefined}
      />
      <div className="flex items-center justify-between gap-3 rounded-xl border border-app-border bg-surface p-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-app-text">
            Gasto recorrente
          </span>
          <span className="text-xs text-app-text-secondary">
            Repete a reserva mensalmente a partir da data inicial.
          </span>
        </div>
        <Toggle
          checked={values.recurrent}
          onChange={handleRecurrentChange}
          label="Gasto recorrente"
        />
      </div>
      {values.recurrent && (
        <Input
          name="endMonth"
          label="Até quando"
          type="month"
          value={values.endMonth}
          onChange={handleChange}
          error={touched.endMonth ? errors.endMonth : undefined}
        />
      )}
    </div>
  );
};

export default AsideExpenseFields;
