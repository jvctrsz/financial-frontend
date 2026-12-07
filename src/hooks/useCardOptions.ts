import { type SelectOption } from "@/components/ui/Select";
import { useCards } from "./useCards";

export const useCardOptions = () => {
  const cards = useCards();
  const cardList = cards.data ?? [];

  // Sem cartão padrão, "usar padrão" faria a API recusar o lançamento.
  const options: SelectOption[] = [
    ...(cardList.some((card) => card.isDefault)
      ? [{ value: "", label: "Usar cartão padrão" }]
      : []),
    ...cardList.map((card) => ({ value: card.id, label: card.name })),
  ];

  return {
    ...cards,
    options,
  };
};
