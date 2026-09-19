import { useRef, useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteCard, setDefaultCard } from "@/api/cards";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import EmptyState from "@/components/domain/EmptyState/EmptyState";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useCards } from "@/hooks/useCards";
import { type Card } from "@/types/api";
import { getCurrentReferenceDate, getReferenceMonthQuery } from "@/utils/date";
import treatGenericError from "@/utils/treatGenericError";
import AddCards from "./AddCards";
import CardRow from "./components/CardRow/CardRow";
import CardsBillingPanel from "./components/CardsBillingPanel/CardsBillingPanel";
import EditCards from "./EditCards";

const CardsPage = () => {
  const [billingDate, setBillingDate] = useState(getCurrentReferenceDate);
  const [selectedCardId, setSelectedCardId] = useState<string>();
  const addCardsRef = useRef<AutoModalRef>(null);
  const editCardsRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const { data: cards = [], error, isLoading, mutate } = useCards();

  const selectedCard =
    cards.find((card) => card.id === selectedCardId) ??
    cards.find((card) => card.isDefault) ??
    cards[0];
  const billingMonth = getReferenceMonthQuery(billingDate);

  const handleSetDefault = async (card: Card) => {
    try {
      await setDefaultCard(card.id);
      toast.success("Cartão padrão atualizado com sucesso.");
      await mutate();
    } catch (requestError) {
      treatGenericError(requestError);
    }
  };

  const handleConfirmRemove = async (cardName: string) => {
    const card = cards.find((currentCard) => currentCard.name === cardName);

    if (!card) return;

    try {
      await deleteCard(card.id);
      toast.success("Cartão excluído com sucesso.");
      await mutate();
    } catch (requestError) {
      treatGenericError(requestError);
    }
  };

  return (
    <Panel
      surface={false}
      isLoading={isLoading}
      hasError={!!error}
      onRetry={() => void mutate()}
      loadingVariant="card"
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Cartões"
        subtitle="Cartões cadastrados e despesas vinculadas ao mês selecionado."
        actions={
          <Button type="button" onClick={() => addCardsRef.current?.show()}>
            <PlusIcon className="size-4" aria-hidden="true" />
            Novo cartão
          </Button>
        }
      />

      {cards.length === 0 && (
        <EmptyState
          title="Nenhum cartão cadastrado."
          message="Adicione um cartão para acompanhar suas despesas vinculadas."
        />
      )}

      {cards.length > 0 && (
        <div className="grid gap-8 lg:grid-cols-3">
          <section
            aria-labelledby="cards-selection"
            className="flex flex-col gap-4 lg:col-span-1"
          >
            <h2 id="cards-selection" className="text-lg font-semibold text-ink">
              Seus cartões
            </h2>
            <div className="flex flex-col gap-4">
              {cards.map((card) => (
                <CardRow
                  key={card.id}
                  card={card}
                  onDelete={() => confirmRef.current?.show(card.name)}
                  onEdit={(currentCard) =>
                    editCardsRef.current?.show(currentCard)
                  }
                  onSelect={(currentCard) => setSelectedCardId(currentCard.id)}
                  onSetDefault={handleSetDefault}
                  selected={selectedCard?.id === card.id}
                />
              ))}
            </div>
          </section>

          <CardsBillingPanel
            billingMonth={billingMonth}
            selectedCard={selectedCard}
            selectedDate={billingDate}
            onSelectedDateChange={setBillingDate}
          />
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
