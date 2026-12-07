import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import { createCard } from "@/api/cards";
import treatGenericError from "@/utils/treatGenericError";
import CardFields from "./CardFields";
import { normalizeCardPayload } from "./utils/functions";
import { cardSchema } from "./utils/validation";
import { type CardFormValues } from "./utils/types";

const AddCards = () => {
  const revalidateFinance = useRevalidateFinance();
  const { hide } = useAutoModal();

  const initialValues: CardFormValues = {
    name: "",
    closingDay: "",
  };

  const handleSubmit = async (
    values: CardFormValues,
    { setSubmitting }: FormikHelpers<CardFormValues>,
  ) => {
    try {
      await createCard(normalizeCardPayload(values));
      toast.success("Cartão cadastrado com sucesso.");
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
      validationSchema={cardSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Novo cartão"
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

export default AddCards;
