import { Form, Formik, type FormikHelpers } from "formik";
import { Link } from "react-router-dom";
import LoginFields from "./LoginFields";
import LoginSubmitButton from "./LoginSubmitButton";
import { normalizeLoginPayload } from "./utils/functions";
import { loginSchema } from "./utils/validation";
import { type LoginFormValues } from "./utils/types";

const LoginPage = () => {
  const initialValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const handleSubmit = (
    values: LoginFormValues,
    { setSubmitting }: FormikHelpers<LoginFormValues>,
  ) => {
    console.log(normalizeLoginPayload(values));
    setSubmitting(false);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={loginSchema}
      onSubmit={handleSubmit}
    >
      <Form className="grid min-h-screen md:grid-cols-2">
        <div className="flex items-center justify-center bg-app-bg p-10 ">
          <div className="flex w-full max-w-sm flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 text-2xl font-extrabold text-app-text">
                <span>Zaimu</span>
              </div>
              <p className="text-sm text-text-secondary">Entre na sua conta</p>
            </div>

            <LoginFields />
            <LoginSubmitButton />

            <p className="text-center text-sm text-text-secondary">
              Não tem conta?{" "}
              <Link to="/register" className="font-semibold text-primary">
                Criar conta
              </Link>
            </p>
          </div>
        </div>

        <div className="hidden flex-col items-center justify-center bg-linear-to-br from-primary to-primary-light p-12 text-white md:flex">
          <div className="flex flex-col items-center gap-3">
            <div className="text-3xl font-extrabold">Zaimu</div>
            <p className="max-w-xs text-center text-base text-primary-soft">
              Seu controle financeiro, do seu jeito.
            </p>
          </div>
        </div>
      </Form>
    </Formik>
  );
};

export default LoginPage;
