import { parseMoney } from "@/utils/currency";
import { todaySaoPaulo } from "@/utils/date";
import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { mixed, object, string } from "yup";
import {
  MAX_DESCRIPTION_LENGTH,
  moneySchema,
  textSchema,
} from "@/utils/validation";
import { createTransaction } from "@/api/transactions";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import { type TransactionType } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";
import TransactionFields from "./TransactionFields";
import { type TransactionFormValues } from "./types";

const AddTransaction = () => {
  const revalidateFinance = useRevalidateFinance();
  const { hide } = useAutoModal();

  const initialValues: TransactionFormValues = {
    type: "DEBIT",
    amount: "",
    description: "",
    transactionDate: todaySaoPaulo(),
    categoryId: "",
    cardId: "",
  };

  const transactionSchema = object({
    type: mixed<TransactionType>()
      .oneOf(["CREDIT", "DEBIT", "PIX"])
      .required("é um campo obrigatório."),
    amount: moneySchema(),
    description: textSchema(MAX_DESCRIPTION_LENGTH),
    transactionDate: string().required("é um campo obrigatório."),
    categoryId: string().required("é um campo obrigatório."),
    cardId: string(),
  });

  const handleSubmit = async (
    values: TransactionFormValues,
    { setSubmitting }: FormikHelpers<TransactionFormValues>,
  ) => {
    try {
      await createTransaction({
        type: values.type,
        amount: parseMoney(values.amount),
        description: values.description,
        transactionDate: values.transactionDate,
        categoryId: values.categoryId,
        cardId:
          values.type === "CREDIT" && values.cardId ? values.cardId : null,
      });
      toast.success("Transação cadastrada com sucesso.");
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
      validationSchema={transactionSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Nova transação"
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
            <TransactionFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddTransaction;
