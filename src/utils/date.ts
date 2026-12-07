import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";

const API_DATE_FORMAT = "yyyy-MM-dd";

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

const saoPauloDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
});

// A API decide "hoje" no fuso de São Paulo; o navegador pode estar em outro.
export const todaySaoPaulo = () => saoPauloDateFormatter.format(new Date());

export const currentMonthSaoPaulo = () => todaySaoPaulo().slice(0, 7);

// Campos de mês (yyyy-MM) vão para a API como o primeiro dia do mês.
export const monthToApi = (month: string) => `${month}-01`;
