import { useFormikContext } from "formik";
import { Input } from "@/components/ui";
import { type CardFormValues } from "./utils/types";

const CardFields = () => {
  const { values, errors, touched, handleChange } =
    useFormikContext<CardFormValues>();

  return (
    <div className="flex flex-col gapped">
      <Input
        name="name"
        label="Nome"
        placeholder="Ex: Nubank"
        value={values.name}
        onChange={handleChange}
        error={touched.name ? errors.name : undefined}
      />
      <Input
        name="closingDay"
        label="Dia de fechamento"
        type="number"
        min={1}
        max={31}
        placeholder="Ex: 12"
        value={values.closingDay}
        onChange={handleChange}
        error={touched.closingDay ? errors.closingDay : undefined}
      />
    </div>
  );
};

export default CardFields;
