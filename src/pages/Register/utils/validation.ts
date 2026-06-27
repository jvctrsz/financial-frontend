import { object, ref, string } from "yup";

export const registerSchema = object({
  name: string().required("é um campo obrigatório."),
  email: string()
    .email("deve ser um email válido.")
    .required("é um campo obrigatório."),
  password: string().required("é um campo obrigatório."),
  confirm_password: string()
    .required("é um campo obrigatório.")
    .oneOf([ref("password")], "devem ser iguais."),
});
