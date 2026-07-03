import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { deleteCard, setDefaultCard } from "@/api/cards";
import { useCards } from "@/hooks/useCards";
import { type Card } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";
import AddCards from "./AddCards";
import EditCards from "./EditCards";
import CardRow from "./components/CardRow/CardRow";

const CardsPage = () => {
  const addCardsRef = useRef<AutoModalRef>(null);
  const editCardsRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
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

  const handleConfirmRemove = async (cardName: string) => {
    const card = cards.find((currentCard) => currentCard.name === cardName);

    if (!card) return;

    try {
      await deleteCard(card.id);
      toast.success("Cartão excluído com sucesso.");
      await mutate();
    } catch (error) {
      treatGenericError(error);
    }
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
              onDelete={() => confirmRef.current?.show(card.name)}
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
      <ConfirmModal
        ref={confirmRef}
        title="Excluir cartão"
        description="Deseja realmente excluir o cartão <strong>[VALUE]</strong>? Esta ação não pode ser desfeita."
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default CardsPage;
