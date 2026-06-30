import { object, ref, string } from "yup";

export const registerSchema = object({
  name: string().required("é um campo obrigatório."),
  email: string()
    .email("deve ser um email válido.")
    .required("é um campo obrigatório."),
  password: string()
    .required("é um campo obrigatório.")
    .min(8, "deve ter no mínimo 8 caracteres."),
  confirm_password: string()
    .required("é um campo obrigatório.")
    .min(8, "deve ter no mínimo 8 caracteres.")
    .oneOf([ref("password")], "devem ser iguais."),
});
