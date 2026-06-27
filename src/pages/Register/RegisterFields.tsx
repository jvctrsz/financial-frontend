import { useFormikContext } from "formik";
import { Input, PasswordInput } from "@/components/ui";
import { type RegisterFormValues } from "./utils/types";

const RegisterFields = () => {
  const { values, errors, touched, handleChange } =
    useFormikContext<RegisterFormValues>();

  return (
    <div className="flex flex-col gap-4">
      <Input
        name="name"
        label="Nome"
        placeholder="joão da silva"
        value={values.name}
        onChange={handleChange}
        error={touched.name ? errors.name : undefined}
      />
      <Input
        name="email"
        label="Email"
        type="email"
        placeholder="voce@email.com"
        value={values.email}
        onChange={handleChange}
        error={touched.email ? errors.email : undefined}
      />
      <PasswordInput
        name="password"
        label="Senha"
        placeholder="********"
        value={values.password}
        onChange={handleChange}
        error={touched.password ? errors.password : undefined}
      />
      <PasswordInput
        name="confirm_password"
        label="Confirmar Senha"
        placeholder="********"
        value={values.confirm_password}
        onChange={handleChange}
        error={touched.confirm_password ? errors.confirm_password : undefined}
      />
    </div>
  );
};

export default RegisterFields;
