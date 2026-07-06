import { type SelectOption } from "@/components/ui/Select";
import { useCards } from "./useCards";

export const useCardOptions = () => {
  const cards = useCards();

  const options: SelectOption[] = [
    { value: "", label: "Usar cartão padrão" },
    ...(cards.data ?? []).map((card) => ({
      value: card.id,
      label: card.name,
    })),
  ];

  return {
    ...cards,
    options,
  };
};
