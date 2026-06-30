import { object, string } from "yup";

export const loginSchema = object({
  email: string()
    .email("deve ser um email válido.")
    .required("é um campo obrigatório."),
  password: string()
    .required("é um campo obrigatório.")
    .min(8, "deve ter no mínimo 8 caracteres."),
});
