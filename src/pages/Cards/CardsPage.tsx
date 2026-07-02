import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { setDefaultCard } from "@/api/cards";
import { useCards } from "@/hooks/useCards";
import { type Card } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";
import AddCards from "./AddCards";
import EditCards from "./EditCards";
import CardRow from "./components/CardRow/CardRow";

const CardsPage = () => {
  const addCardsRef = useRef<AutoModalRef>(null);
  const editCardsRef = useRef<AutoModalRef>(null);
  const { data: cards = [], error, isLoading, mutate } = useCards();

  const openAddCards = () => addCardsRef.current?.show();
  const openEditCards = (card: Card) => editCardsRef.current?.show(card);

  const handleSetDefault = async (card: Card) => {
    try {
      await setDefaultCard(card.id);
      toast.success("Cartão padrão atualizado com sucesso.");
      await mutate();
    } catch (setDefaultError) {
      treatGenericError(setDefaultError);
    }
  };

  const handleDelete = () => {
    // TODO: abrir o componente global de confirmação antes de chamar DELETE /cards/:id.
  };

  return (
    <Panel
      title="Cartões"
      subtitle="Gerencie os cartões usados nas faturas e transações de crédito."
      actions={
        <Button type="button" onClick={openAddCards}>
          <PlusIcon className="size-4" />
          Novo cartão
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col gap-4"
    >
      {cards.length === 0 && (
        <p className="text-sm text-app-text-secondary flex flex-col items-center gap-4 p-10 text-center">
          Nenhum cartão cadastrado ainda.
        </p>
      )}

      {cards.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <CardRow
              key={card.id}
              card={card}
              onEdit={openEditCards}
              onSetDefault={handleSetDefault}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <AutoModal ref={addCardsRef}>
        <AddCards mutate={mutate} />
      </AutoModal>
      <AutoModal ref={editCardsRef}>
        <EditCards mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default CardsPage;
