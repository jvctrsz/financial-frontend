import { number, object, string } from "yup";

export const cardSchema = object({
  name: string().required("é um campo obrigatório."),
  closingDay: number()
    .typeError("deve ser um número.")
    .required("é um campo obrigatório.")
    .min(1, "deve ser maior ou igual a 1.")
    .max(31, "deve ser menor ou igual a 31."),
});
