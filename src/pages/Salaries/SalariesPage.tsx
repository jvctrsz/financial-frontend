import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteSalary } from "@/api/salaries";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useSalaries } from "@/hooks/useSalaries";
import treatGenericError from "@/utils/treatGenericError";
import AddSalary from "./AddSalary";
import SalaryRow from "./SalaryRow";
import { getCurrentSalary } from "./utils/functions";

const SalariesPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addSalaryRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const { data: salaries = [], error, isLoading, mutate } = useSalaries();
  const currentSalary = getCurrentSalary(salaries);

  const handleConfirmRemove = async (salaryId: string) => {
    const salary = salaries.find((salary) => salary.id === salaryId);

    if (!salary) return;

    try {
      await deleteSalary(salary.id);
      toast.success("Salário excluído com sucesso.");
      await revalidateFinance();
    } catch (error) {
      treatGenericError(error);
    }
  };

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
      onRetry={() => void mutate()}
      wrapperClassName="max-w-none"
      className="flex flex-col"
    >
      {salaries.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-4 text-center text-sm text-app-text-secondary">
          Nenhum salário cadastrado ainda.
        </p>
      )}

      {salaries.length > 0 &&
        salaries.map((salary) => (
          <SalaryRow
            key={salary.id}
            salary={salary}
            isCurrent={salary.id === currentSalary?.id}
            onRemove={() => confirmRef.current?.show(salary.id)}
          />
        ))}

      <AutoModal ref={addSalaryRef}>
        <AddSalary />
      </AutoModal>
      <ConfirmModal
        ref={confirmRef}
        title="Excluir salário"
        description="Deseja realmente excluir o salário mais recente? Esta ação não pode ser desfeita."
        showInput={false}
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default SalariesPage;
