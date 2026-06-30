import { Form, Formik, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router-dom";
import LoginFields from "./LoginFields";
import { loginSchema } from "./utils/validation";
import { type LoginFormValues } from "./utils/types";
import { Button, Panel } from "@/components/ui";
import { login } from "@/api/auth";
import { useSetAtom } from "jotai";
import { accessTokenAtom, authStatusAtom } from "@/atoms/auth";
import { AuthSidePage } from "@/components/domain";
import treatGenericError from "@/utils/treatGenericError";
import toast from "react-hot-toast";

const LoginPage = () => {
  const navigate = useNavigate();
  const setAccessToken = useSetAtom(accessTokenAtom);
  const setAuthStatus = useSetAtom(authStatusAtom);

  const initialValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const handleSubmit = async (
    values: LoginFormValues,
    { setSubmitting }: FormikHelpers<LoginFormValues>,
  ) => {
    try {
      const { accessToken } = await login(values);
      setAccessToken(accessToken);
      setAuthStatus("authenticated");

      toast.success("Login realizado com sucesso.");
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
      validationSchema={loginSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="grid min-h-screen md:grid-cols-2">
          <div className="flex items-center justify-center bg-app-bg p-10">
            <Panel
              title="Zaimu"
              subtitle="Entre na sua conta"
              className="grid gap-4"
            >
              <LoginFields />
              <Button
                type="submit"
                disabled={isSubmitting}
                loading={isSubmitting}
              >
                Entrar
              </Button>
              <p className="text-center text-sm text-text-secondary">
                Não tem conta?{" "}
                <Link to="/registrar" className="font-semibold text-primary">
                  Criar conta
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

export default LoginPage;
