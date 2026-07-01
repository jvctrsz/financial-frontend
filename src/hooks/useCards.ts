import useSWR from "swr";
import { type Card } from "@/types/api";

export const useCards = () => {
  return useSWR<Card[]>("/cards");
};
