import { format } from "date-fns";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { mixed, number, object, string } from "yup";
import { createTransaction } from "@/api/transactions";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import { type TransactionType } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";
import TransactionFields from "./TransactionFields";
import { type TransactionFormValues } from "./types";

interface AddTransactionProps {
  mutate: () => Promise<unknown>;
}

const AddTransaction = ({ mutate }: AddTransactionProps) => {
  const { hide } = useAutoModal();

  const initialValues: TransactionFormValues = {
    type: "DEBIT",
    amount: "",
    description: "",
    transactionDate: format(new Date(), "yyyy-MM-dd"),
    categoryId: "",
    cardId: "",
  };

  const transactionSchema = object({
    type: mixed<TransactionType>()
      .oneOf(["CREDIT", "DEBIT", "PIX"])
      .required("é um campo obrigatório."),
    amount: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .moreThan(0, "deve ser maior que 0."),
    description: string().required("é um campo obrigatório."),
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
        amount: Number(values.amount),
        description: values.description,
        transactionDate: values.transactionDate,
        categoryId: values.categoryId,
        cardId:
          values.type === "CREDIT" && values.cardId ? values.cardId : null,
      });
      toast.success("Transação cadastrada com sucesso.");
      await mutate();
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
