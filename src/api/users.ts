import api from "./client";
import { type CurrentUser, type UpdateUserPayload } from "@/types/api";

export const updateCurrentUser = async (payload: UpdateUserPayload) => {
  const { data } = await api.patch<CurrentUser>("/users/me", payload);
  return data;
};
