import { parseMoney } from "@/utils/currency";
import { monthToApi } from "@/utils/date";
import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { boolean, object, string } from "yup";
import {
  MAX_DESCRIPTION_LENGTH,
  moneySchema,
  textSchema,
} from "@/utils/validation";
import { createAsideExpense } from "@/api/asideExpenses";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import AsideExpenseFields from "./AsideExpenseFields";
import { type AsideExpenseFormValues } from "./types";

const AddAsideExpense = () => {
  const revalidateFinance = useRevalidateFinance();
  const { hide } = useAutoModal();

  const initialValues: AsideExpenseFormValues = {
    description: "",
    amount: "",
    startMonth: "",
    recurrent: false,
    endMonth: "",
  };

  const asideExpenseSchema = object({
    description: textSchema(MAX_DESCRIPTION_LENGTH),
    amount: moneySchema(),
    startMonth: string().required("é um campo obrigatório."),
    recurrent: boolean().required(),
    endMonth: string().when(
      ["recurrent", "startMonth"],
      ([recurrent, startMonth], schema) => {
        if (!recurrent || !startMonth) return schema;

        return schema.test(
          "valid-end-month",
          "deve ser igual ou posterior ao início.",
          (endMonth) => !endMonth || endMonth >= startMonth,
        );
      },
    ),
  });

  const handleSubmit = async (
    values: AsideExpenseFormValues,
    { setSubmitting }: FormikHelpers<AsideExpenseFormValues>,
  ) => {
    try {
      await createAsideExpense({
        description: values.description,
        amount: parseMoney(values.amount),
        startMonth: monthToApi(values.startMonth),
        recurrent: values.recurrent,
        ...(values.recurrent &&
          values.endMonth && { endMonth: monthToApi(values.endMonth) }),
      });
      toast.success("Gasto à parte cadastrado com sucesso.");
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
      validationSchema={asideExpenseSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Novo gasto"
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
            <AsideExpenseFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddAsideExpense;
