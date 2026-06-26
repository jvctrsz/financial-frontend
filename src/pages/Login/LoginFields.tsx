import { useFormikContext } from "formik";
import { Input, PasswordInput } from "@/components/ui";
import { type LoginFormValues } from "./utils/types";

const LoginFields = () => {
  const { values, errors, touched, handleChange } =
    useFormikContext<LoginFormValues>();

  return (
    <div className="flex flex-col gap-4">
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
    </div>
  );
};

export default LoginFields;
