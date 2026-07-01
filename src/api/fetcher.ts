import api from "./client";

export const fetcher = (url: string) =>
  api.get(url).then((response) => response.data);
