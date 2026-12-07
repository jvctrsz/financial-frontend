import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import { updateCard } from "@/api/cards";
import { type Card } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";
import CardFields from "./CardFields";
import { normalizeCardPayload } from "./utils/functions";
import { cardSchema } from "./utils/validation";
import { type CardFormValues } from "./utils/types";

const EditCards = () => {
  const revalidateFinance = useRevalidateFinance();
  const { data: card, hide } = useAutoModal<Card>();

  const initialValues: CardFormValues = {
    name: card?.name ?? "",
    closingDay: card ? String(card.closingDay) : "",
  };

  const handleSubmit = async (
    values: CardFormValues,
    { setSubmitting }: FormikHelpers<CardFormValues>,
  ) => {
    if (!card) {
      setSubmitting(false);
      return;
    }

    try {
      await updateCard(card.id, normalizeCardPayload(values));
      toast.success("Cartão atualizado com sucesso.");
      await revalidateFinance();
      hide();
    } catch (error) {
      treatGenericError(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={cardSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Editar cartão"
            actions={<CloseButton />}
            surface={false}
            wrapperClassName="max-w-md p-6"
            footer={
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  onClick={hide}
                  color="gray"
                  colorType="secondary"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                >
                  Salvar
                </Button>
              </div>
            }
          >
            <CardFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default EditCards;
