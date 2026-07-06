import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { number, object, string } from "yup";
import { createInstallmentExpense } from "@/api/installmentExpenses";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import InstallmentExpenseFields from "./InstallmentExpenseFields";
import { type InstallmentExpenseFormValues } from "./types";

interface AddInstallmentExpenseProps {
  mutate: () => Promise<unknown>;
}

const AddInstallmentExpense = ({ mutate }: AddInstallmentExpenseProps) => {
  const { hide } = useAutoModal();

  const initialValues: InstallmentExpenseFormValues = {
    description: "",
    totalAmount: "",
    installmentAmount: "",
    totalInstallments: "",
    paymentMethod: "",
    categoryId: "",
    cardId: "",
  };

  const installmentExpenseSchema = object({
    description: string().required("é um campo obrigatório."),
    totalAmount: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .moreThan(0, "deve ser maior que 0."),
    installmentAmount: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .moreThan(0, "deve ser maior que 0."),
    totalInstallments: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .integer("deve ser um número inteiro.")
      .moreThan(0, "deve ser maior que 0."),
    paymentMethod: string()
      .oneOf(["CREDIT_CARD", "BOLETO"])
      .required("é um campo obrigatório."),
    categoryId: string().required("é um campo obrigatório."),
    cardId: string(),
  });

  const handleSubmit = async (
    values: InstallmentExpenseFormValues,
    { setSubmitting }: FormikHelpers<InstallmentExpenseFormValues>,
  ) => {
    try {
      if (!values.paymentMethod) return;

      await createInstallmentExpense({
        description: values.description,
        totalAmount: Number(values.totalAmount),
        installmentAmount: Number(values.installmentAmount),
        totalInstallments: Number(values.totalInstallments),
        paymentMethod: values.paymentMethod,
        categoryId: values.categoryId,
        ...(values.paymentMethod === "CREDIT_CARD" && {
          cardId: values.cardId || null,
        }),
      });
      toast.success(
        "Gasto parcelado cadastrado. A primeira parcela debita agora; as futuras entram quando os próximos salários forem cadastrados.",
      );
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
      validationSchema={installmentExpenseSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Novo gasto parcelado"
            actions={<CloseButton />}
            wrapperClassName="max-w-md p-7 shadow-preview"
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
