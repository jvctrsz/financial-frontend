import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { AutoModal, Button } from "@/components/ui";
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
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gapped">
        <div>
          <h1 className="text-2xl font-bold text-app-text">Cartões</h1>
          <p className="text-sm text-app-text-secondary">
            Gerencie os cartões usados nas faturas e transações de crédito.
          </p>
        </div>
        <Button type="button" onClick={openAddCards}>
          <PlusIcon className="size-4" />
          Novo cartão
        </Button>
      </div>

      {isLoading && (
        <div className="rounded-2xl border border-app-border bg-surface p-6 text-sm text-app-text-secondary shadow-card">
          Carregando cartões...
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-danger-soft bg-surface p-6 text-sm text-danger shadow-card">
          Não foi possível carregar os cartões.
        </div>
      )}

      {!isLoading && !error && cards.length === 0 && (
        <div className="flex flex-col items-center rounded-2xl border border-app-border bg-surface p-10 text-center shadow-card gapped">
          <p className="text-sm text-app-text-secondary">
            Nenhum cartão cadastrado ainda.
          </p>
          <Button type="button" onClick={openAddCards}>
            <PlusIcon className="size-4" />
            Novo cartão
          </Button>
        </div>
      )}

      {cards.length > 0 && (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gapped">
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

      <AutoModal ref={addCardsRef} title="Novo cartão">
        <AddCards mutate={mutate} />
      </AutoModal>
      <AutoModal ref={editCardsRef} title="Editar cartão">
        <EditCards mutate={mutate} />
      </AutoModal>
    </>
  );
};

export default CardsPage;
