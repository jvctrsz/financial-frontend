import { parseMoney } from "@/utils/currency";
import { getInstallmentSplit } from "./utils/functions";
import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { number, object, string } from "yup";
import {
  MAX_DESCRIPTION_LENGTH,
  MAX_INSTALLMENTS,
  moneySchema,
  textSchema,
} from "@/utils/validation";
import { createInstallmentExpense } from "@/api/installmentExpenses";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import { todaySaoPaulo } from "@/utils/date";
import InstallmentExpenseFields from "./InstallmentExpenseFields";
import { type InstallmentExpenseFormValues } from "./types";

const AddInstallmentExpense = () => {
  const revalidateFinance = useRevalidateFinance();
  const { hide } = useAutoModal();

  const initialValues: InstallmentExpenseFormValues = {
    description: "",
    totalAmount: "",
    totalInstallments: "",
    paymentMethod: "",
    purchaseDate: todaySaoPaulo(),
    categoryId: "",
    cardId: "",
  };

  const installmentExpenseSchema = object({
    description: textSchema(MAX_DESCRIPTION_LENGTH),
    totalAmount: moneySchema(),
    totalInstallments: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .integer("deve ser um número inteiro.")
      .moreThan(0, "deve ser maior que 0.")
      .max(MAX_INSTALLMENTS, "deve ser no máximo 72."),
    paymentMethod: string()
      .oneOf(["CREDIT_CARD", "BOLETO"])
      .required("é um campo obrigatório."),
    purchaseDate: string().required("é um campo obrigatório."),
    categoryId: string().required("é um campo obrigatório."),
    cardId: string(),
  });

  const handleSubmit = async (
    values: InstallmentExpenseFormValues,
    { setSubmitting }: FormikHelpers<InstallmentExpenseFormValues>,
  ) => {
    try {
      const split = getInstallmentSplit(
        values.totalAmount,
        values.totalInstallments,
      );
      if (!values.paymentMethod || !split) return;

      await createInstallmentExpense({
        description: values.description,
        totalAmount: parseMoney(values.totalAmount),
        installmentAmount: split.regular,
        totalInstallments: Number(values.totalInstallments),
        paymentMethod: values.paymentMethod,
        purchaseDate: values.purchaseDate,
        categoryId: values.categoryId,
        ...(values.paymentMethod === "CREDIT_CARD" && {
          cardId: values.cardId || null,
        }),
      });
      toast.success("Gasto parcelado cadastrado com sucesso.");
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
      validationSchema={installmentExpenseSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Novo gasto parcelado"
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
            <InstallmentExpenseFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddInstallmentExpense;
