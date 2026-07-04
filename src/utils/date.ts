import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

export const formatLongDate = (date: string | Date) => {
  const parsedDate = typeof date === "string" ? parseISO(date) : date;

  return format(parsedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
};

export const formatShortDate = (date: string | Date) => {
  const parsedDate = typeof date === "string" ? parseISO(date) : date;

  return format(parsedDate, "dd/MM/yyyy", { locale: ptBR });
};
