import { useFormikContext } from "formik";
import { Button } from "@/components/ui";
import { type LoginFormValues } from "./utils/types";

const LoginSubmitButton = () => {
  const { isSubmitting } = useFormikContext<LoginFormValues>();

  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      loading={isSubmitting}
      className="w-full py-3 text-base"
    >
      Entrar
    </Button>
  );
};

export default LoginSubmitButton;
