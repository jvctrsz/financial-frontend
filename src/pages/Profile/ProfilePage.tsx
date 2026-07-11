import { Form, Formik, type FormikHelpers } from "formik";
import { Button, Panel } from "@/components/ui";
import ProfileFields from "./ProfileFields";
import { type ProfileFormValues } from "./types";

const ProfilePage = () => {
  const initialValues: ProfileFormValues = {
    name: "",
    email: "",
    password: "",
  };

  const handleSubmit = (
    _values: ProfileFormValues,
    { setSubmitting }: FormikHelpers<ProfileFormValues>,
  ) => {
    setSubmitting(false);
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form>
          <Panel
            title="Perfil"
            subtitle="Gerencie suas informações pessoais e credenciais de acesso."
            wrapperClassName="max-w-none p-6 shadow-card"
            className="flex flex-col gap-6"
            footer={
              <div className="flex justify-end border-t border-app-border pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                >
                  Salvar alterações
                </Button>
              </div>
            }
          >
            <ProfileFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default ProfilePage;
