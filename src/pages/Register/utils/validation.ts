import { object, ref } from "yup";
import {
  MAX_NAME_LENGTH,
  emailSchema,
  passwordSchema,
  textSchema,
} from "@/utils/validation";

export const registerSchema = object({
  name: textSchema(MAX_NAME_LENGTH),
  email: emailSchema(),
  password: passwordSchema(),
  confirm_password: passwordSchema().oneOf(
    [ref("password")],
    "devem ser iguais.",
  ),
});
