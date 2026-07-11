import { format, parse, startOfMonth } from "date-fns";
export {
  getCurrentReferenceDate,
  getReferenceMonthQuery,
} from "@/utils/date";

const DATE_INPUT_FORMAT = "yyyy-MM-dd";

export const normalizeReferenceMonth = (date: string) => {
  const parsedDate = parse(date, DATE_INPUT_FORMAT, new Date());

  return format(startOfMonth(parsedDate), DATE_INPUT_FORMAT);
};
