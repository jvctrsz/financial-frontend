import type { LoginFormValues } from "@/pages/Login/utils/types";
import type { RegisterFormValues } from "@/pages/Register/utils/types";
import axios from "axios";

const baseUrl = import.meta.env.VITE_API_URL;

interface AccessToken {
  accessToken: string;
}

export const login = async (payload: LoginFormValues) => {
  const { data } = await axios.post<AccessToken>(
    `${baseUrl}/auth/login`,
    payload,
    {
      withCredentials: true,
    },
  );
  return data;
};

export const register = async (payload: RegisterFormValues) => {
  const { data } = await axios.post<AccessToken>(
    `${baseUrl}/auth/register`,
    payload,
    {
      withCredentials: true,
    },
  );
  return data;
};

export const refreshAccessToken = async () => {
  const { data } = await axios.post<AccessToken>(
    `${baseUrl}/auth/refresh`,
    undefined,
    {
      withCredentials: true,
    },
  );
  return data;
};

export const logout = async () => {
  await axios.post(`${baseUrl}/auth/logout`, undefined, {
    withCredentials: true,
  });
};
