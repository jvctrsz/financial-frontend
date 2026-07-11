import useSWR from "swr";
import { type CurrentUser } from "@/types/api";

export const useCurrentUser = () => {
  return useSWR<CurrentUser>("/users/me");
};
