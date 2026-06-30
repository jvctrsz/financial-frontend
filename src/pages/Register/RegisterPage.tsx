import { Form, Formik, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router-dom";
import RegisterFields from "./RegisterFields";
import { registerSchema } from "./utils/validation";
import { type RegisterFormValues } from "./utils/types";
import { Button, Panel } from "@/components/ui";
import { register } from "@/api/auth";
import { useSetAtom } from "jotai";
import { accessTokenAtom, authStatusAtom } from "@/atoms/auth";
import { normalizeRegisterPayload } from "./utils/functions";
import { AuthSidePage } from "@/components/domain";
import treatGenericError from "@/utils/treatGenericError";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const navigate = useNavigate();
  const setAccessToken = useSetAtom(accessTokenAtom);
  const setAuthStatus = useSetAtom(authStatusAtom);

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
      const { accessToken } = await register(normalizeRegisterPayload(values));
      setAccessToken(accessToken);
      setAuthStatus("authenticated");

      toast.success("Registro realizado com sucesso.");
      navigate("/", { replace: true });
    } catch (error) {
      setAccessToken(null);
      setAuthStatus("unauthenticated");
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
          <div className="flex items-center justify-center bg-app-bg p-10">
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
                Entrar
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
