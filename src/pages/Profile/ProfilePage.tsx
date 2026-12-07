import treatGenericError from "@/utils/treatGenericError";
import { Form, Formik, type FormikHelpers } from "formik";
import { object, string } from "yup";
import {
  MAX_NAME_LENGTH,
  MAX_PASSWORD_LENGTH,
  emailSchema,
  textSchema,
} from "@/utils/validation";
import toast from "react-hot-toast";
import { AsyncState, Button, Panel } from "@/components/ui";
import { updateCurrentUser } from "@/api/users";
import { unauthenticUser } from "@/atoms/auth";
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
        wrapperClassName="max-w-none"
      >
        <AsyncState
          isLoading={isLoading}
          hasError={!!error}
          onRetry={() => void mutate()}
        />
      </Panel>
    );
  }

  const initialValues: ProfileFormValues = {
    name: currentUser.name,
    email: currentUser.email,
    password: "",
    currentPassword: "",
  };

  const profileSchema = object({
    name: textSchema(MAX_NAME_LENGTH),
    email: emailSchema(),
    password: string()
      .max(MAX_PASSWORD_LENGTH, "deve ter no máximo 128 caracteres.")
      .test(
        "minimum-length",
        "deve ter no mínimo 8 caracteres.",
        (password) => !password || password.length >= 8,
      ),
    currentPassword: string()
      .max(MAX_PASSWORD_LENGTH)
      .when(["email", "password"], {
        is: (email: string, password?: string) =>
          email !== initialValues.email || !!password,
        then: (schema) =>
          schema.required("é obrigatória para alterar email ou senha."),
      }),
  });

  const handleSubmit = async (
    values: ProfileFormValues,
    { setFieldValue, setSubmitting }: FormikHelpers<ProfileFormValues>,
  ) => {
    const payload = getUpdateUserPayload(values, initialValues);

    if (!Object.keys(payload).length) {
      setSubmitting(false);
      return;
    }

    try {
      const updatedUser = await updateCurrentUser(payload);

      if (payload.password) {
        toast.success("Senha alterada. Entre novamente.");
        unauthenticUser();
        return;
      }

      await mutate(updatedUser, { revalidate: true });
      await setFieldValue("password", "", false);
      await setFieldValue("currentPassword", "", false);
      toast.success("Perfil atualizado com sucesso.");
    } catch (error) {
      treatGenericError(error);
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
            wrapperClassName="max-w-none"
            footer={
              <div className="flex justify-end border-t border-app-border pt-4">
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
            <ProfileFields />
          </Panel>
        </Form>
      )}
    </Formik>
  );
};

export default ProfilePage;
