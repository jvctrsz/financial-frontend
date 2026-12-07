import useSWR from "swr";
import { keys } from "@/api/keys";
import { type CurrentUser } from "@/types/api";

export const useCurrentUser = () => {
  return useSWR<CurrentUser>(keys.currentUser);
};
