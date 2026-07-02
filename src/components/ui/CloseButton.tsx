import { XMarkIcon } from "@heroicons/react/24/outline";
import { useAutoModal } from "./AutoModal/context";

export const CloseButton = () => {
  const { hide } = useAutoModal();

  return (
    <button type="button" onClick={hide} aria-label="Fechar">
      <XMarkIcon className="size-5" />
    </button>
  );
};
