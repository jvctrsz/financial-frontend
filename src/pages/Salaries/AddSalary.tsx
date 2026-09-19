import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { number, object, string } from "yup";
import { createSalary } from "@/api/salaries";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import SalaryFields from "./SalaryFields";
import { type SalaryFormValues } from "./types";

interface AddSalaryProps {
  mutate: () => Promise<unknown>;
}

const AddSalary = ({ mutate }: AddSalaryProps) => {
  const { hide } = useAutoModal();

  const initialValues: SalaryFormValues = {
    amount: "",
    paidAt: "",
  };

  const salarySchema = object({
    amount: number()
      .typeError("deve ser um número.")
      .required("é um campo obrigatório.")
      .moreThan(0, "deve ser maior que 0."),
    paidAt: string().required("é um campo obrigatório."),
  });

  const handleSubmit = async (
    values: SalaryFormValues,
    { setSubmitting }: FormikHelpers<SalaryFormValues>,
  ) => {
    try {
      await createSalary({
        amount: Number(values.amount),
        paidAt: values.paidAt,
      });
      toast.success("Salário cadastrado com sucesso.");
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
