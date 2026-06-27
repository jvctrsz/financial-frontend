import type { LoginFormValues } from "@/pages/Login/utils/types";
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
