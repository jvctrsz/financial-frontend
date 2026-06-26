import { type LoginFormValues } from "./types";

export const normalizeLoginPayload = (values: LoginFormValues) => ({
  ...values,
});
