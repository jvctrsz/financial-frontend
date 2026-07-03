import { useFormikContext } from "formik";
import { Input } from "@/components/ui";

interface CategoryFormValues {
  name: string;
}

const CategoryFields = () => {
  const { values, errors, touched, handleChange } =
    useFormikContext<CategoryFormValues>();

  return (
    <Input
      name="name"
      label="Nome"
      placeholder="Ex: Alimentação"
      value={values.name}
      onChange={handleChange}
      error={touched.name ? errors.name : undefined}
    />
  );
};

export default CategoryFields;
