import { number, object } from "yup";
import { MAX_NAME_LENGTH, textSchema } from "@/utils/validation";

export const cardSchema = object({
  name: textSchema(MAX_NAME_LENGTH),
  closingDay: number()
    .typeError("deve ser um número.")
    .required("é um campo obrigatório.")
    .min(1, "deve ser maior ou igual a 1.")
    .max(31, "deve ser menor ou igual a 31."),
});
