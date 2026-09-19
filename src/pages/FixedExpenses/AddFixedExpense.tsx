import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { mixed, number, object, string } from "yup";
import { createFixedExpense } from "@/api/fixedExpenses";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import FixedExpenseFields from "./FixedExpenseFields";
import {
  type FixedExpenseFormValues,
  type FixedExpensePaymentMethod,
} from "./types";

interface AddFixedExpenseProps {
  mutate: () => Promise<unknown>;
}

const AddFixedExpense = ({ mutate }: AddFixedExpenseProps) => {
  const { hide } = useAutoModal();

  const initialValues: FixedExpenseFormValues = {
    name: "",
    amount: "",
    categoryId: "",
    paymentMethod: "DEBIT",
    chargeDay: "",
    cardId: "",
    endMonth: "",
    startInCurrentPeriod: true,
  };

  const fixedExpenseSchema = object({
    name: string().required("é um campo obrigatório."),
    amount: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .moreThan(0, "deve ser maior que 0."),
    categoryId: string().required("é um campo obrigatório."),
    paymentMethod: mixed<FixedExpensePaymentMethod>()
      .oneOf(["CREDIT", "DEBIT", "PIX"])
      .required("é um campo obrigatório."),
    chargeDay: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .integer("deve ser um número inteiro.")
      .min(1, "deve ser no mínimo 1.")
      .max(31, "deve ser no máximo 31."),
    cardId: string(),
    endMonth: string(),
    startInCurrentPeriod: mixed<boolean>().required(),
  });

  const handleSubmit = async (
    values: FixedExpenseFormValues,
    { setSubmitting }: FormikHelpers<FixedExpenseFormValues>,
  ) => {
    try {
      await createFixedExpense({
        name: values.name,
        amount: Number(values.amount),
        categoryId: values.categoryId,
        paymentMethod: values.paymentMethod,
        chargeDay: Number(values.chargeDay),
        ...(values.paymentMethod === "CREDIT" && {
          cardId: values.cardId || null,
        }),
        ...(values.endMonth && {
          endMonth: values.endMonth,
        }),
        startInCurrentPeriod: values.startInCurrentPeriod,
      });
      toast.success("Gasto fixo cadastrado com sucesso.");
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
      validationSchema={fixedExpenseSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Novo gasto fixo"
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
            <FixedExpenseFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddFixedExpense;
