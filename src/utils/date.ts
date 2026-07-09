import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";

const API_DATE_FORMAT = "yyyy-MM-dd";
const MONTH_INPUT_FORMAT = "yyyy-MM";

const parseDateOnly = (date: string | Date) => {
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

export const getFirstDayOfMonth = (month: string) => {
  return format(parse(month, MONTH_INPUT_FORMAT, new Date()), API_DATE_FORMAT);
};