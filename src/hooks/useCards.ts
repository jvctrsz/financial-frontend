import useSWR from "swr";
import { keys } from "@/api/keys";
import { type Card } from "@/types/api";

export const useCards = () => {
  return useSWR<Card[]>(keys.cards);
};
