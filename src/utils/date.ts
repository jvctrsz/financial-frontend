import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";

const API_DATE_FORMAT = "yyyy-MM-dd";
const API_MONTH_FORMAT = "yyyy-MM";

export const parseDateOnly = (date: string | Date) => {
  if (date instanceof Date) return date;

  return parse(date.split("T")[0], API_DATE_FORMAT, new Date());
};

export const formatDateWithMonthName = (date: string | Date) => {
  return format(parseDateOnly(date), "dd 'de' MMMM 'de' yyyy", {
    locale: ptBR,
  });
};

export const formatDateAsDayMonthYear = (date: string | Date) => {
  return format(parseDateOnly(date), "dd/MM/yyyy", { locale: ptBR });
};

export const getCurrentReferenceDate = () => {
  return format(new Date(), API_DATE_FORMAT);
};

export const getReferenceMonthQuery = (date: string) => {
  return format(parseDateOnly(date), API_MONTH_FORMAT);
};
