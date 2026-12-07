import { parseMoney } from "@/utils/currency";
import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { boolean, object, string } from "yup";
import {
  MAX_DESCRIPTION_LENGTH,
  moneySchema,
  textSchema,
} from "@/utils/validation";
import { createIncome } from "@/api/incomes";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import IncomeFields from "./IncomeFields";
import { type IncomeFormValues } from "./types";
import { currentMonthSaoPaulo, monthToApi } from "@/utils/date";

const AddIncome = () => {
  const revalidateFinance = useRevalidateFinance();
  const { hide } = useAutoModal();

  const initialValues: IncomeFormValues = {
    description: "",
    amount: "",
    month: currentMonthSaoPaulo(),
    includeInBalance: false,
  };

  const incomeSchema = object({
    description: textSchema(MAX_DESCRIPTION_LENGTH),
    amount: moneySchema(),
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
        amount: parseMoney(values.amount),
        month: monthToApi(values.month),
        includeInBalance: values.includeInBalance,
      });
      toast.success("Entrada cadastrada com sucesso.");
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
