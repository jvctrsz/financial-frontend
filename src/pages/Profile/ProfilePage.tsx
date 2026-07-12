import { Form, Formik, type FormikHelpers } from "formik";
import { object, string } from "yup";
import toast from "react-hot-toast";
import { Button, Panel } from "@/components/ui";
import { updateCurrentUser } from "@/api/users";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import ProfileFields from "./ProfileFields";
import { type ProfileFormValues } from "./types";
import { getUpdateUserPayload } from "./utils/functions";

const ProfilePage = () => {
  const { data: currentUser, error, isLoading, mutate } = useCurrentUser();

  if (!currentUser) {
    return (
      <Panel
        title="Perfil"
        subtitle="Gerencie suas informações pessoais e credenciais de acesso."
        wrapperClassName="max-w-none p-6 shadow-card"
        isLoading={isLoading}
        hasError={!!error}
      />
    );
  }

  const initialValues: ProfileFormValues = {
    name: currentUser.name,
    email: currentUser.email,
    password: "",
  };

  const profileSchema = object({
    name: string().required("é um campo obrigatório."),
    email: string()
      .email("deve ser um email válido.")
      .required("é um campo obrigatório."),
    password: string().test(
      "minimum-length",
      "deve ter no mínimo 8 caracteres.",
      (password) => !password || password.length >= 8,
    ),
  });

  const handleSubmit = async (
    values: ProfileFormValues,
    {
      setFieldValue,
      setSubmitting,
    }: FormikHelpers<ProfileFormValues>,
  ) => {
    const payload = getUpdateUserPayload(values, initialValues);

    if (!Object.keys(payload).length) {
      setSubmitting(false);
      return;
    }

    try {
      const updatedUser = await updateCurrentUser(payload);
      await mutate(updatedUser, { revalidate: true });
      await setFieldValue("password", "", false);
      toast.success("Perfil atualizado com sucesso.");
    } catch {
      return;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={profileSchema}
      enableReinitialize
      onSubmit={handleSubmit}
    >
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
