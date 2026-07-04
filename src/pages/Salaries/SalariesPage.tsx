import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useSalaries } from "@/hooks/useSalaries";
import AddSalary from "./AddSalary";
import SalaryRow from "./SalaryRow";
import { getCurrentSalary } from "./utils/functions";

const SalariesPage = () => {
  const addSalaryRef = useRef<AutoModalRef>(null);
  const { data: salaries = [], error, isLoading, mutate } = useSalaries();
  const currentSalary = getCurrentSalary(salaries);

  return (
    <Panel
      title="Salários"
      subtitle="Acompanhe o histórico de salários que abre cada período financeiro."
      actions={
        <Button type="button" onClick={() => addSalaryRef.current?.show()}>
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

      {salaries.length > 0 &&
        salaries.map((salary) => (
          <SalaryRow
            key={salary.id}
            salary={salary}
            isCurrent={salary.id === currentSalary?.id}
          />
        ))}

      <AutoModal ref={addSalaryRef}>
        <AddSalary mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default SalariesPage;
