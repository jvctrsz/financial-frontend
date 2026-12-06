import { object } from "yup";
import { emailSchema, passwordSchema } from "@/utils/validation";

export const loginSchema = object({
  email: emailSchema(),
  password: passwordSchema(),
});
