import { PlusIcon } from "@heroicons/react/24/outline";
import { Button, Panel } from "@/components/ui";
import { useSalaries } from "@/hooks/useSalaries";

const SalariesPage = () => {
  const { data: salaries = [], error, isLoading } = useSalaries();

  return (
    <Panel
      title="Salários"
      subtitle="Acompanhe o histórico de salários que abre cada período financeiro."
      actions={
        <Button type="button">
          <PlusIcon className="size-4" />
          Novo salário
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {salaries.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhum salário cadastrado ainda.
        </p>
      )}

      {salaries.length > 0 && (
        <p className="text-sm text-app-text-secondary">
          {salaries.length} salário(s) cadastrado(s).
        </p>
      )}
    </Panel>
  );
};

export default SalariesPage;
