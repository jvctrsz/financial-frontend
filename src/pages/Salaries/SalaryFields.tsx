import { useFormikContext } from "formik";
import { Input } from "@/components/ui";
import { type SalaryFormValues } from "./types";

const SalaryFields = () => {
  const { values, errors, touched, handleChange } =
    useFormikContext<SalaryFormValues>();

  return (
    <div className="flex flex-col gap-4">
      <Input
        name="amount"
        label="Valor"
        type="number"
        min={0}
        step="0.01"
        placeholder="Ex: 3000"
        value={values.amount}
        onChange={handleChange}
        error={touched.amount ? errors.amount : undefined}
      />
      <Input
        name="paidAt"
        label="Data de recebimento"
        type="date"
        value={values.paidAt}
        onChange={handleChange}
        error={touched.paidAt ? errors.paidAt : undefined}
      />
    </div>
  );
};

export default SalaryFields;
