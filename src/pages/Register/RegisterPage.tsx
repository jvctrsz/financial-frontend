import { Form, Formik, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router-dom";
import RegisterFields from "./RegisterFields";
import { registerSchema } from "./utils/validation";
import { type RegisterFormValues } from "./utils/types";
import { Button, Panel } from "@/components/ui";
import { login, register } from "@/api/auth";
import { authenticUser, unauthenticUser } from "@/atoms/auth";
import { normalizeRegisterPayload } from "./utils/functions";
import { AuthSidePage } from "@/components/domain";
import treatGenericError from "@/utils/treatGenericError";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const navigate = useNavigate();

  const initialValues: RegisterFormValues = {
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  };

  const handleSubmit = async (
    values: RegisterFormValues,
    { setSubmitting }: FormikHelpers<RegisterFormValues>,
  ) => {
    try {
      const payload = normalizeRegisterPayload(values);
      await register(payload);
      const { accessToken } = await login({
        email: payload.email,
        password: payload.password,
      });
      authenticUser(accessToken);

      toast.success("Registro realizado com sucesso.");
      navigate("/", { replace: true });
    } catch (error) {
      unauthenticUser();
      treatGenericError(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={registerSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="grid min-h-screen md:grid-cols-2">
          <div className="flex items-center justify-center bg-app-bg p-4 md:p-10">
            <Panel
              title="Zaimu"
              subtitle="Crie sua conta"
              className="grid gap-4"
            >
              <RegisterFields />
              <Button
                type="submit"
                disabled={isSubmitting}
                loading={isSubmitting}
              >
                Criar conta
              </Button>
              <p className="text-center text-sm text-text-secondary">
                Já tem conta?{" "}
                <Link to="/login" className="font-semibold text-primary">
                  Entrar
                </Link>
              </p>
            </Panel>
          </div>

          <AuthSidePage />
        </Form>
      )}
    </Formik>
  );
};

export default RegisterPage;
