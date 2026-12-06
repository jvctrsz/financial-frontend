import { useFormikContext } from "formik";
import { Input, PasswordInput } from "@/components/ui";
import { type ProfileFormValues } from "./types";

const ProfileFields = () => {
  const { values, errors, touched, handleChange } =
    useFormikContext<ProfileFormValues>();

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold text-app-text">
            Informações pessoais
          </h2>
          <p className="text-sm text-text-secondary">
            Atualize os dados usados para identificar sua conta.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            name="name"
            label="Nome"
            placeholder="João da Silva"
            value={values.name}
            onChange={handleChange}
            error={touched.name ? errors.name : undefined}
          />
          <Input
            name="email"
            label="Email"
            type="email"
            placeholder="voce@email.com"
            value={values.email}
            onChange={handleChange}
            error={touched.email ? errors.email : undefined}
          />
        </div>
      </section>

      <section className="flex flex-col gap-4 border-t border-border pt-4">
        <div>
          <h2 className="text-lg font-bold text-app-text">Alterar senha</h2>
          <p className="text-sm text-text-secondary">
            Preencha somente se quiser definir uma nova senha.
          </p>
        </div>
        <PasswordInput
          name="password"
          label="Nova senha"
          placeholder="********"
          value={values.password}
          onChange={handleChange}
          error={touched.password ? errors.password : undefined}
          className="max-w-md"
        />
      </section>

      <section className="flex flex-col gap-4 border-t border-border pt-4">
        <div>
          <h2 className="text-lg font-bold text-app-text">Confirmação</h2>
          <p className="text-sm text-text-secondary">
            Informe sua senha atual para alterar email ou senha.
          </p>
        </div>
        <PasswordInput
          name="currentPassword"
          label="Senha atual"
          placeholder="********"
          value={values.currentPassword}
          onChange={handleChange}
          error={touched.currentPassword ? errors.currentPassword : undefined}
          className="max-w-md"
        />
      </section>
    </div>
  );
};

export default ProfileFields;
