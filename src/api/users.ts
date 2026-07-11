import api from "./client";
import { type CurrentUser, type UpdateUserPayload } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";

export const getCurrentUser = async () => {
  try {
    const { data } = await api.get<CurrentUser>("/users/me");
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const updateCurrentUser = async (payload: UpdateUserPayload) => {
  try {
    const { data } = await api.patch<CurrentUser>("/users/me", payload);
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};
