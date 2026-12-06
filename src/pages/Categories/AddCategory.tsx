import { Form, Formik, type FormikHelpers } from "formik";
import toast from "react-hot-toast";
import { object } from "yup";
import { MAX_NAME_LENGTH, textSchema } from "@/utils/validation";
import { createCategory } from "@/api/categories";
import { Button, CloseButton, Panel, useAutoModal } from "@/components/ui";
import treatGenericError from "@/utils/treatGenericError";
import CategoryFields from "./CategoryFields";

interface AddCategoryProps {
  mutate: () => Promise<unknown>;
}

interface AddCategoryModalData {
  parentId?: string;
}

interface CategoryFormValues {
  name: string;
}

const AddCategory = ({ mutate }: AddCategoryProps) => {
  const { data, hide } = useAutoModal<AddCategoryModalData>();
  const parentId = data?.parentId;
  const categoryLabel = parentId ? "Subcategoria" : "Categoria";

  const initialValues: CategoryFormValues = {
    name: "",
  };

  const categorySchema = object({
    name: textSchema(MAX_NAME_LENGTH),
  });

  const handleSubmit = async (
    values: CategoryFormValues,
    { setSubmitting }: FormikHelpers<CategoryFormValues>,
  ) => {
    try {
      await createCategory({ name: values.name, parentId });
      toast.success(`${categoryLabel} cadastrada com sucesso.`);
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
      validationSchema={categorySchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title={`Nova ${categoryLabel.toLowerCase()}`}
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
            <CategoryFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default AddCategory;
