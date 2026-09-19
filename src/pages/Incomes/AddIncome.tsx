import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { boolean, number, object, string } from "yup";
import { createIncome } from "@/api/incomes";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import IncomeFields from "./IncomeFields";
import { type IncomeFormValues } from "./types";
import {
  getCurrentReferenceDate,
  normalizeReferenceMonth,
} from "./utils/functions";

interface AddIncomeProps {
  mutate: () => Promise<unknown>;
}

const AddIncome = ({ mutate }: AddIncomeProps) => {
  const { hide } = useAutoModal();

  const initialValues: IncomeFormValues = {
    description: "",
    amount: "",
    month: getCurrentReferenceDate(),
    includeInBalance: false,
  };

  const incomeSchema = object({
    description: string().required("é um campo obrigatório."),
    amount: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .moreThan(0, "deve ser maior que 0."),
    month: string().required("é um campo obrigatório."),
    includeInBalance: boolean().required(),
  });

  const handleSubmit = async (
    values: IncomeFormValues,
    { setSubmitting }: FormikHelpers<IncomeFormValues>,
  ) => {
    try {
      await createIncome({
        description: values.description,
        amount: Number(values.amount),
        month: normalizeReferenceMonth(values.month),
        includeInBalance: values.includeInBalance,
      });
      toast.success("Entrada cadastrada com sucesso.");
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
      validationSchema={incomeSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Nova entrada"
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
            <IncomeFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddIncome;
