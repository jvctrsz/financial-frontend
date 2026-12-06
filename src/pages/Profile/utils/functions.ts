import { type UpdateUserPayload } from "@/types/api";
import { type ProfileFormValues } from "../types";

export const getUpdateUserPayload = (
  values: ProfileFormValues,
  initialValues: ProfileFormValues,
) => {
  const payload: UpdateUserPayload = {};

  if (values.name !== initialValues.name) payload.name = values.name;
  if (values.email !== initialValues.email) payload.email = values.email;
  if (values.password) payload.password = values.password;
  if (payload.email || payload.password)
    payload.currentPassword = values.currentPassword;

  return payload;
};
