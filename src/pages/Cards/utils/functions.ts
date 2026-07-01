import { type CardFormValues } from "./types";

export const normalizeCardPayload = (values: CardFormValues) => {
  return {
    name: values.name.trim(),
    closingDay: Number(values.closingDay),
  };
};
