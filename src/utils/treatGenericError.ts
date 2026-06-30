import { AxiosError } from "axios";
import toast from "react-hot-toast";

const DEFAULT_ERROR_MESSAGE = "Ocorreu um erro inesperado. Tente novamente.";

const getApiMessage = (error: unknown) => {
  if (!(error instanceof AxiosError)) return undefined;

  const message = error.response?.data?.message;

  if (typeof message === "string") return message;
  if (Array.isArray(message)) return message[0];
  return undefined;
};

const treatGenericError = (error: unknown) => {
  toast.error(getApiMessage(error) ?? DEFAULT_ERROR_MESSAGE);
};

export default treatGenericError;
