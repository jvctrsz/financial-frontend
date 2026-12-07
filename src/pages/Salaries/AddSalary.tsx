import { parseMoney } from "@/utils/currency";
import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { object, string } from "yup";
import { moneySchema } from "@/utils/validation";
import { createSalary } from "@/api/salaries";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import SalaryFields from "./SalaryFields";
import { type SalaryFormValues } from "./types";

const AddSalary = () => {
  const revalidateFinance = useRevalidateFinance();
  const { hide } = useAutoModal();

  const initialValues: SalaryFormValues = {
    amount: "",
    paidAt: "",
  };

  const salarySchema = object({
    amount: moneySchema(),
    paidAt: string().required("é um campo obrigatório."),
  });

  const handleSubmit = async (
    values: SalaryFormValues,
    { setSubmitting }: FormikHelpers<SalaryFormValues>,
  ) => {
    try {
      await createSalary({
        amount: parseMoney(values.amount),
        paidAt: values.paidAt,
      });
      toast.success("Salário cadastrado com sucesso.");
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
      validationSchema={salarySchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Novo salário"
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
            <SalaryFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddSalary;
