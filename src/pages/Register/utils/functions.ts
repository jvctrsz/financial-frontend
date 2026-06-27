import type { RegisterFormValues } from "./types";

export const normalizeRegisterPayload = (values: RegisterFormValues) => {
  const { confirm_password, ...payload } = values;
  return payload;
};
