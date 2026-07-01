import api from "./client";
import { type Card } from "@/types/api";

export interface CardPayload {
  name: string;
  closingDay: number;
}

export const listCards = async () => {
  const { data } = await api.get<Card[]>("/cards");
  return data;
};

export const createCard = async (payload: CardPayload) => {
  const { data } = await api.post<Card>("/cards", payload);
  return data;
};

export const updateCard = async (id: string, payload: Partial<CardPayload>) => {
  const { data } = await api.patch<Card>(`/cards/${id}`, payload);
  return data;
};

export const setDefaultCard = async (id: string) => {
  const { data } = await api.patch<Card>(`/cards/default/${id}`);
  return data;
};

export const deleteCard = async (id: string) => {
  await api.delete(`/cards/${id}`);
};
