import { parseMoney } from "./currency";
import { number, string } from "yup";

export const MAX_MONEY_AMOUNT = 9_999_999_999.99;
export const MAX_NAME_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 255;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_PASSWORD_LENGTH = 128;
export const MAX_INSTALLMENTS = 72;

const hasAtMostTwoDecimals = (value?: number) =>
  value === undefined || Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;

// Campos de valor são texto (vírgula pt-BR); "" fica vazio para cair no "obrigatório".
const toMoneyNumber = (_: unknown, original: unknown) =>
  typeof original === "string"
    ? original.trim()
      ? parseMoney(original)
      : undefined
    : original;

export const positiveAmountSchema = () =>
  number()
    .transform(toMoneyNumber)
    .typeError("deve ser um número.")
    .required("é um campo obrigatório.")
    .moreThan(0, "deve ser maior que 0.")
    .max(MAX_MONEY_AMOUNT, "valor muito alto.");

export const moneySchema = () =>
  positiveAmountSchema().test(
    "max-decimals",
    "deve ter no máximo 2 casas decimais.",
    hasAtMostTwoDecimals,
  );

export const textSchema = (maxLength: number) =>
  string()
    .required("é um campo obrigatório.")
    .max(maxLength, `deve ter no máximo ${maxLength} caracteres.`);

export const emailSchema = () =>
  string()
    .email("deve ser um email válido.")
    .required("é um campo obrigatório.")
    .max(
      MAX_EMAIL_LENGTH,
      `deve ter no máximo ${MAX_EMAIL_LENGTH} caracteres.`,
    );

export const passwordSchema = () =>
  string()
    .required("é um campo obrigatório.")
    .min(8, "deve ter no mínimo 8 caracteres.")
    .max(
      MAX_PASSWORD_LENGTH,
      `deve ter no máximo ${MAX_PASSWORD_LENGTH} caracteres.`,
    );
