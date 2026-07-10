import { format, parse, startOfMonth } from "date-fns";

const DATE_INPUT_FORMAT = "yyyy-MM-dd";
const MONTH_QUERY_FORMAT = "yyyy-MM";

export const getCurrentReferenceDate = () => {
  return format(new Date(), DATE_INPUT_FORMAT);
};

export const getReferenceMonthQuery = (date: string) => {
  const parsedDate = parse(date, DATE_INPUT_FORMAT, new Date());

  return format(parsedDate, MONTH_QUERY_FORMAT);
};

export const normalizeReferenceMonth = (date: string) => {
  const parsedDate = parse(date, DATE_INPUT_FORMAT, new Date());

  return format(startOfMonth(parsedDate), DATE_INPUT_FORMAT);
};
