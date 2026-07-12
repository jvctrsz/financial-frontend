import type { RegisterFormValues } from "./types";

export const normalizeRegisterPayload = (values: RegisterFormValues) => {
  return {
    name: values.name,
    email: values.email,
    password: values.password,
  };
};
